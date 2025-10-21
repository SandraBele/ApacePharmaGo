# 🚀 GoApace Healthcare Portal

**Real-time inventory synchronization platform for healthcare supply chains**

## ✨ Features

- 🔄 **Real-Time Inventory Sync** - WebSocket-based live updates
- 🏥 **Multi-Role Dashboard** - Pharmacy, Wholesaler, Sales Rep, Admin interfaces  
- 📊 **Live Analytics** - Real-time inventory tracking and alerts
- 🔗 **ERP Integration** - Sage Evolution, Sage Pastel support
- 🛡️ **Enterprise Security** - Role-based access control, HIPAA compliance
- 📱 **Mobile Responsive** - Works on all devices

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- pnpm (recommended) or npm

### Installation
```bash
# Clone the repository
git clone https://github.com/goapace/healthcare-portal.git
cd healthcare-portal

# Install dependencies
pnpm install

# Copy environment configuration
cp .env.example .env

# Start development server
pnpm dev
```

### Environment Configuration
```bash
# Required for real-time inventory
VITE_INVENTORY_API_URL=https://api.goapace.com/v1
VITE_INVENTORY_API_KEY=your_api_key_here
VITE_WEBSOCKET_URL=wss://api.goapace.com/v1/inventory/sync

# Feature flags
VITE_ENABLE_REALTIME_INVENTORY=true
VITE_DEMO_MODE=true
```

## 🔧 Development

### Project Structure
```
src/
├── components/
│   ├── dashboard/          # Dashboard components
│   │   ├── RealTimeInventory.tsx
│   │   └── ...
│   └── ui/                 # Reusable UI components
├── services/
│   └── inventorySync.ts    # Real-time sync service
├── pages/                  # Route pages
├── contexts/               # React contexts
└── types/                  # TypeScript definitions
```

### Key Components

#### Real-Time Inventory Service
```typescript
import { createInventorySyncService } from './services/inventorySync';

const inventorySync = createInventorySyncService({
  apiKey: 'your_api_key',
  endpoint: 'https://api.goapace.com/v1'
});

await inventorySync.connect();
```

#### Dashboard Integration
```typescript
import RealTimeInventory from './components/dashboard/RealTimeInventory';

function Dashboard() {
  return <RealTimeInventory />;
}
```

## 📡 API Integration

### WebSocket Connection
```javascript
const ws = new WebSocket('wss://api.goapace.com/v1/inventory/sync');

// Send inventory update
ws.send(JSON.stringify({
  type: 'inventory_update',
  payload: {
    productId: 'prod-001',
    currentStock: 245,
    updateType: 'sale'
  }
}));
```

### REST API
```bash
# Push inventory update
curl -X POST https://api.goapace.com/v1/inventory/sync \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"productId": "prod-001", "currentStock": 245}'
```

## 🧪 Demo Accounts

| Role | Email | Password | Access |
|------|-------|----------|--------|
| **Admin Demo** | admin@goapace.com | demo123 | Full system access |
| **Wholesaler Demo** | wholesaler@demo.com | demo123 | Product management |
| **Medical Service Provider Demo** | pharmacy@demo.com | demo123 | Order placement, multi-supplier ordering, real-time inventory |
| **Sales Rep Demo** | sales@demo.com | demo123 | Territory management |

## 🏗️ Build & Deploy

### Production Build
```bash
# Build for production
pnpm build

# Preview production build
pnpm preview

# Deploy (example)
pnpm deploy
```

### Docker Deployment
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 80
CMD ["npm", "run", "preview", "--", "--host", "0.0.0.0", "--port", "80"]
```

## 🔗 Integration Examples

### Pharmacy POS Integration
```javascript
// When a sale occurs
const update = {
  productId: 'prod-001',
  currentStock: await getCurrentStock('prod-001'),
  previousStock: await getPreviousStock('prod-001'),
  updateType: 'sale'
};

await inventorySync.pushInventoryUpdate(update);
```

### ERP Integration (Wholesaler)
```csharp
// C# example for Sage Evolution
var integration = new GoApaceERPIntegration(apiKey, wholesalerId);
await integration.ConnectAsync();

// Handle incoming inventory updates
integration.OnInventoryUpdate += async (update) => {
    await UpdateSageInventory(update.ProductId, update.CurrentStock);
};
```

## 📊 Real-Time Features

### Live Inventory Dashboard
- WebSocket connection status
- Real-time stock level updates  
- Low stock alerts
- Automated reorder suggestions
- Integration health monitoring

### Analytics & Reporting
- Live inventory trends
- Stock movement tracking
- Predictive analytics
- Performance metrics
- Audit trails

## 🛡️ Security

### Authentication
- JWT-based user authentication
- API key authentication for integrations
- Role-based access control (RBAC)

### Data Protection
- HTTPS/WSS encryption
- HIPAA compliance features
- Audit logging
- Data anonymization

### Rate Limiting
- 1000 requests/minute per API key
- WebSocket connection limits
- Retry mechanisms with exponential backoff

## 📚 Documentation

- [API Documentation](https://docs.goapace.com)
- [Integration Guide](./developer-integration-guide.md)
- [WebSocket API Reference](https://docs.goapace.com/websocket)
- [SDK Documentation](https://docs.goapace.com/sdks)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

- **Developer Support**: developers@goapace.com
- **Documentation**: https://docs.goapace.com
- **Discord**: https://discord.gg/goapace-developers
- **GitHub Issues**: https://github.com/goapace/healthcare-portal/issues

---

**Made with ❤️ for healthcare professionals worldwide**
