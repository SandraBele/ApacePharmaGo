// Real-time Inventory Synchronization Service
// Handles live inventory updates between pharmacies and wholesalers

export interface InventoryUpdate {
  productId: string;
  sku: string;
  currentStock: number;
  previousStock: number;
  location: string;
  timestamp: string;
  pharmacyId: string;
  wholesalerId: string;
  updateType: 'sale' | 'restock' | 'return' | 'adjustment';
  metadata?: {
    orderId?: string;
    batchNumber?: string;
    expiryDate?: string;
  };
}

export interface InventorySyncConfig {
  endpoint: string;
  apiKey: string;
  syncInterval: number;
  batchSize: number;
  retryAttempts: number;
}

export class InventorySyncService {
  private ws: WebSocket | null = null;
  private config: InventorySyncConfig;
  private eventListeners: Map<string, Function[]> = new Map();
  private syncQueue: InventoryUpdate[] = [];
  private isConnected = false;

  constructor(config: InventorySyncConfig) {
    this.config = config;
    this.setupEventListeners();
  }

  // Initialize WebSocket connection for real-time updates
  async connect(): Promise<void> {
    try {
      const wsUrl = this.config.endpoint.replace('http', 'ws') + '/inventory/sync';
      this.ws = new WebSocket(wsUrl);

      this.ws.onopen = () => {
        this.isConnected = true;
        this.emit('connected', { timestamp: new Date().toISOString() });
        this.authenticateConnection();
      };

      this.ws.onmessage = (event) => {
        const data = JSON.parse(event.data);
        this.handleIncomingUpdate(data);
      };

      this.ws.onclose = () => {
        this.isConnected = false;
        this.emit('disconnected', { timestamp: new Date().toISOString() });
        this.attemptReconnection();
      };

      this.ws.onerror = (error) => {
        this.emit('error', error);
      };

    } catch (error) {
      throw new Error(`Failed to connect to inventory sync service: ${error}`);
    }
  }

  // Send authentication after connection
  private authenticateConnection(): void {
    if (this.ws && this.isConnected) {
      this.ws.send(JSON.stringify({
        type: 'auth',
        apiKey: this.config.apiKey,
        timestamp: new Date().toISOString()
      }));
    }
  }

  // Handle incoming inventory updates from other systems
  private handleIncomingUpdate(data: any): void {
    switch (data.type) {
      case 'inventory_update':
        this.emit('inventoryUpdate', data.payload);
        break;
      case 'low_stock_alert':
        this.emit('lowStockAlert', data.payload);
        break;
      case 'sync_confirmation':
        this.emit('syncConfirmation', data.payload);
        break;
      default:
        console.warn('Unknown message type:', data.type);
    }
  }

  // Push inventory update to wholesaler systems
  async pushInventoryUpdate(update: InventoryUpdate): Promise<boolean> {
    try {
      // Add to sync queue
      this.syncQueue.push(update);

      // If WebSocket is connected, send immediately
      if (this.isConnected && this.ws) {
        this.ws.send(JSON.stringify({
          type: 'inventory_update',
          payload: update
        }));
        return true;
      }

      // Otherwise, use HTTP API as fallback
      return await this.httpSyncUpdate(update);

    } catch (error) {
      console.error('Failed to push inventory update:', error);
      return false;
    }
  }

  // HTTP fallback for inventory sync
  private async httpSyncUpdate(update: InventoryUpdate): Promise<boolean> {
    try {
      const response = await fetch(`${this.config.endpoint}/inventory/sync`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.config.apiKey}`
        },
        body: JSON.stringify(update)
      });

      return response.ok;
    } catch (error) {
      console.error('HTTP sync failed:', error);
      return false;
    }
  }

  // Batch sync for multiple inventory updates
  async batchSync(updates: InventoryUpdate[]): Promise<{
    successful: number;
    failed: number;
    errors: string[];
  }> {
    const results = { successful: 0, failed: 0, errors: [] as string[] };

    // Process in batches
    for (let i = 0; i < updates.length; i += this.config.batchSize) {
      const batch = updates.slice(i, i + this.config.batchSize);
      
      try {
        const response = await fetch(`${this.config.endpoint}/inventory/batch-sync`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${this.config.apiKey}`
          },
          body: JSON.stringify({ updates: batch })
        });

        if (response.ok) {
          results.successful += batch.length;
        } else {
          results.failed += batch.length;
          results.errors.push(`Batch failed: ${response.statusText}`);
        }
      } catch (error) {
        results.failed += batch.length;
        results.errors.push(`Network error: ${error}`);
      }
    }

    return results;
  }

  // Get real-time inventory status for specific products
  async getInventoryStatus(productIds: string[]): Promise<Map<string, any>> {
    try {
      const response = await fetch(`${this.config.endpoint}/inventory/status`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.config.apiKey}`
        },
        body: JSON.stringify({ productIds })
      });

      const data = await response.json();
      return new Map(Object.entries(data.inventory));
    } catch (error) {
      console.error('Failed to get inventory status:', error);
      return new Map();
    }
  }

  // Subscribe to specific product inventory updates
  subscribeToProduct(productId: string, callback: (update: InventoryUpdate) => void): void {
    if (this.ws && this.isConnected) {
      this.ws.send(JSON.stringify({
        type: 'subscribe',
        productId
      }));
    }

    this.addEventListener('inventoryUpdate', (update: InventoryUpdate) => {
      if (update.productId === productId) {
        callback(update);
      }
    });
  }

  // Event listener management
  addEventListener(event: string, callback: Function): void {
    if (!this.eventListeners.has(event)) {
      this.eventListeners.set(event, []);
    }
    this.eventListeners.get(event)!.push(callback);
  }

  removeEventListener(event: string, callback: Function): void {
    const listeners = this.eventListeners.get(event);
    if (listeners) {
      const index = listeners.indexOf(callback);
      if (index > -1) {
        listeners.splice(index, 1);
      }
    }
  }

  private emit(event: string, data: any): void {
    const listeners = this.eventListeners.get(event);
    if (listeners) {
      listeners.forEach(callback => callback(data));
    }
  }

  // Setup default event listeners
  private setupEventListeners(): void {
    this.addEventListener('connected', () => {
      console.log('✅ Inventory sync service connected');
    });

    this.addEventListener('disconnected', () => {
      console.warn('⚠️ Inventory sync service disconnected');
    });

    this.addEventListener('error', (error) => {
      console.error('❌ Inventory sync error:', error);
    });
  }

  // Attempt reconnection with exponential backoff
  private attemptReconnection(): void {
    let attempts = 0;
    const maxAttempts = this.config.retryAttempts;

    const reconnect = () => {
      if (attempts < maxAttempts) {
        attempts++;
        const delay = Math.pow(2, attempts) * 1000; // Exponential backoff
        
        setTimeout(() => {
          console.log(`Reconnection attempt ${attempts}/${maxAttempts}`);
          this.connect().catch(() => reconnect());
        }, delay);
      }
    };

    reconnect();
  }

  // Cleanup resources
  disconnect(): void {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
    this.isConnected = false;
    this.eventListeners.clear();
  }
}

// Factory function for creating inventory sync service
export function createInventorySyncService(config: Partial<InventorySyncConfig> = {}): InventorySyncService {
  const defaultConfig: InventorySyncConfig = {
    endpoint: process.env.VITE_INVENTORY_API_URL || 'https://api.goapace.com/v1',
    apiKey: process.env.VITE_INVENTORY_API_KEY || '',
    syncInterval: 5000, // 5 seconds
    batchSize: 50,
    retryAttempts: 5
  };

  return new InventorySyncService({ ...defaultConfig, ...config });
}
