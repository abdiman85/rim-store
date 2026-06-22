import React, { useState, useEffect, useRef } from 'react';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Send,
  Wallet,
  History,
  AlertTriangle,
  Sun,
  Moon,
  Plus,
  Search,
  Settings,
  Layers,
  Cpu,
  FileText,
  Database,
  QrCode,
  Edit,
  Trash,
  CheckCircle,
  X,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  Download,
  Shield,
  RefreshCw,
  Bell,
  Sliders,
  Eye,
  Briefcase
} from 'lucide-react';

// --- INITIAL MOCK DATA ---
const INITIAL_PRODUCTS = [
  { id: 'PROD-001', name: 'Solana Saga Phone 2', category: 'Electronics', price: 599.00, cryptoPrice: { ETH: '0.18', USDT: '599', BTC: '0.009' }, stock: 45, minStock: 10, sku: 'RIM-SOL-002', status: 'In Stock', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=150&auto=format&fit=crop&q=60' },
  { id: 'PROD-002', name: 'Ledger Nano X Custom', category: 'Web3 Hardware', price: 149.00, cryptoPrice: { ETH: '0.045', USDT: '149', BTC: '0.0022' }, stock: 8, minStock: 15, sku: 'RIM-LDG-009', status: 'Low Stock', image: 'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?w=150&auto=format&fit=crop&q=60' },
  { id: 'PROD-003', name: 'Ethereum Node Raspberry Pi 5', category: 'Web3 Hardware', price: 349.00, cryptoPrice: { ETH: '0.105', USDT: '349', BTC: '0.0052' }, stock: 12, minStock: 5, sku: 'RIM-RPI-005', status: 'In Stock', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=150&auto=format&fit=crop&q=60' },
  { id: 'PROD-004', name: 'Aptos Explorer Jacket', category: 'Apparel', price: 89.00, cryptoPrice: { ETH: '0.027', USDT: '89', BTC: '0.0013' }, stock: 0, minStock: 8, sku: 'RIM-APT-JKT', status: 'Out of Stock', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=150&auto=format&fit=crop&q=60' },
  { id: 'PROD-005', name: 'RTFKT Cryptokicks (Physical Pair)', category: 'Sneakers', price: 850.00, cryptoPrice: { ETH: '0.26', USDT: '850', BTC: '0.013' }, stock: 14, minStock: 3, sku: 'RIM-RTF-SNE', status: 'In Stock', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=150&auto=format&fit=crop&q=60' }
];

const INITIAL_SALES = [
  { id: 'TXN-9021', product: 'Solana Saga Phone 2', quantity: 1, total: 599.00, currency: 'USDT', customer: 'Vitalik B.', date: '2026-06-22 14:32', status: 'Confirmed', block: 20119283, txHash: '0x3f5c...92a1' },
  { id: 'TXN-9020', product: 'Ledger Nano X Custom', quantity: 2, total: 298.00, currency: 'ETH', customer: 'Satoshi N.', date: '2026-06-22 11:15', status: 'Confirmed', block: 20119210, txHash: '0x88f2...01cb' },
  { id: 'TXN-9019', product: 'Ethereum Node Raspberry Pi 5', quantity: 1, total: 349.00, currency: 'BTC', customer: 'Alice Wood', date: '2026-06-21 16:45', status: 'Confirmed', block: 20118844, txHash: '0xa41b...c920' },
  { id: 'TXN-9018', product: 'RTFKT Cryptokicks', quantity: 1, total: 850.00, currency: 'USDT', customer: 'Bob Vance', date: '2026-06-20 09:30', status: 'Confirmed', block: 20117520, txHash: '0x7e2d...41fa' }
];

const INITIAL_CUSTOMERS = [
  { id: 'CUST-001', name: 'Vitalik Buterin', email: 'vitalik@ethereum.org', wallet: '0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045', totalOrders: 14, totalSpent: 4210.00 },
  { id: 'CUST-002', name: 'Satoshi Nakamoto', email: 'satoshi@gmx.com', wallet: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F', totalOrders: 28, totalSpent: 9850.00 },
  { id: 'CUST-003', name: 'Alice Wood', email: 'alice@rimstore.io', wallet: '0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC', totalOrders: 3, totalSpent: 648.00 },
  { id: 'CUST-004', name: 'Bob Vance', email: 'bob@vance refrigeration.com', wallet: '0x90F8bf649036492b14c514d0E68477163014113b', totalOrders: 1, totalSpent: 850.00 }
];

const INITIAL_SUPPLIERS = [
  { id: 'SUPP-001', name: 'Web3 Gear Distribution Corp', contact: 'Mark Cuban', email: 'mark@web3gear.io', productsSupplied: 12, phone: '+1-555-0198' },
  { id: 'SUPP-002', name: 'Saga Hardware Labs', contact: 'Anatoly Y.', email: 'anatoly@solanalabs.com', productsSupplied: 4, phone: '+1-555-0211' },
  { id: 'SUPP-003', name: 'RTFKT & Nike Corp Wholesaler', contact: 'Benoit P.', email: 'benoit@rtfkt.com', productsSupplied: 7, phone: '+33-9-338-21' }
];

const INITIAL_AUDIT_LOGS = [
  { id: 'LOG-001', user: 'Super Admin', action: 'Connected Web3 Wallet', target: '0x71C...976F', date: '2026-06-22 15:02' },
  { id: 'LOG-002', user: 'Store Manager', action: 'Updated Stock (Ledger Nano X)', target: '8 units', date: '2026-06-22 13:45' },
  { id: 'LOG-003', user: 'Telegram Bot', action: 'Queried Inventory via /inventory', target: 'Authorized Request', date: '2026-06-22 12:10' },
  { id: 'LOG-004', user: 'Sales Staff', action: 'Created Sale (TXN-9021)', target: 'Solana Saga Phone 2', date: '2026-06-22 11:15' }
];

export default function App() {
  // Theme & Layout States
  const [theme, setTheme] = useState('dark');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [currentRole, setCurrentRole] = useState('Super Admin');
  const [currentStore, setCurrentStore] = useState('Rim Store Main (London)');
  
  // App core states
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [sales, setSales] = useState(INITIAL_SALES);
  const [customers, setCustomers] = useState(INITIAL_CUSTOMERS);
  const [suppliers, setSuppliers] = useState(INITIAL_SUPPLIERS);
  const [auditLogs, setAuditLogs] = useState(INITIAL_AUDIT_LOGS);
  
  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [productFilter, setProductFilter] = useState('All');
  
  // Modal controllers
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showBarcodeScanner, setShowBarcodeScanner] = useState(false);
  const [scannedResult, setScannedResult] = useState('');
  
  // Toast notifications system
  const [toasts, setToasts] = useState([]);
  
  // Web3 State Simulation
  const [walletConnected, setWalletConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');
  const [walletBalance, setWalletBalance] = useState('0.00');
  const [activeNetwork, setActiveNetwork] = useState('Ethereum Mainnet');
  const [isMintingTx, setIsMintingTx] = useState(false);
  const [txHistory, setTxHistory] = useState([
    { hash: '0x3f5c091adbb646e32d32ff1875e52a92ab1f92a1', block: 20119283, method: 'VerifyPayment', value: '599 USDT', status: 'Success' },
    { hash: '0x88f21903ba8de693a0bcfd9f67a2e0a2901c01cb', block: 20119210, method: 'VerifyPayment', value: '0.045 ETH', status: 'Success' },
    { hash: '0xa41bebc20703c14d9fc12d1bca1e9cb16410c920', block: 20118844, method: 'VerifyPayment', value: '0.0052 BTC', status: 'Success' }
  ]);

  // Form states for adding/editing product
  const [prodForm, setProdForm] = useState({
    name: '', category: 'Electronics', price: '', stock: '', minStock: '', sku: '', image: ''
  });

  // Sales wizard state
  const [newSale, setNewSale] = useState({
    productId: '', quantity: 1, customerId: '', cryptoCurrency: 'USDT'
  });

  // Telegram Bot Live Terminal Simulator State
  const [tgBotActive, setTgBotActive] = useState(true);
  const [botMessages, setBotMessages] = useState([
    { sender: 'bot', text: '🤖 Welcome to RIM Store Bot! Access live inventory, sales logging, and real-time alerts. Type /help to see all commands.', time: '14:20' },
    { sender: 'user', text: '/inventory', time: '14:30' },
    { sender: 'bot', text: '📦 *Current RIM Store Inventory:* \n\n• Solana Saga Phone 2: 45 in stock\n• Ledger Nano X: 8 in stock (⚠️ LOW STOCK)\n• Aptos Explorer Jacket: Out of stock (🚨 OUT OF STOCK)\n• RTFKT Cryptokicks: 14 in stock', time: '14:30' }
  ]);
  const [botInput, setBotInput] = useState('');
  const chatEndRef = useRef(null);

  // Auto scroll TG chat to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [botMessages]);

  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  // Log activity helper
  const logActivity = (action, target) => {
    const newLog = {
      id: `LOG-${Math.floor(100 + Math.random() * 900)}`,
      user: currentRole,
      action,
      target,
      date: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  // --- WEB3 SIMULATED ACTIONS ---
  const connectWallet = () => {
    if (walletConnected) {
      setWalletConnected(false);
      setWalletAddress('');
      setWalletBalance('0.00');
      showToast('Wallet disconnected', 'warning');
      logActivity('Disconnected Web3 Wallet', 'Metamask');
    } else {
      setWalletConnected(true);
      const mockAddr = '0x' + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
      setWalletAddress(mockAddr);
      setWalletBalance((Math.random() * 5 + 1.2).toFixed(4));
      showToast('Connected to Metamask Successfully!', 'success');
      logActivity('Connected Web3 Wallet', `${mockAddr.substring(0,6)}...${mockAddr.substring(36)}`);
    }
  };

  const switchNetwork = (net) => {
    setActiveNetwork(net);
    showToast(`Switched network to ${net}`, 'success');
    logActivity('Switched Network', net);
  };

  // --- CURRENCY CONVERTER ---
  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!prodForm.name || !prodForm.price || !prodForm.stock || !prodForm.sku) {
      showToast('Please fill all required fields', 'error');
      return;
    }

    const priceNum = parseFloat(prodForm.price);
    const stockNum = parseInt(prodForm.stock);
    const minStockNum = parseInt(prodForm.minStock || '5');

    let calculatedStatus = 'In Stock';
    if (stockNum === 0) calculatedStatus = 'Out of Stock';
    else if (stockNum <= minStockNum) calculatedStatus = 'Low Stock';

    const defaultImg = prodForm.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=150&auto=format&fit=crop&q=60';

    if (editingProduct) {
      // Edit mode
      setProducts(prev => prev.map(p => p.id === editingProduct.id ? {
        ...p,
        name: prodForm.name,
        category: prodForm.category,
        price: priceNum,
        cryptoPrice: {
          ETH: (priceNum / 3200).toFixed(4),
          USDT: priceNum.toString(),
          BTC: (priceNum / 65000).toFixed(5)
        },
        stock: stockNum,
        minStock: minStockNum,
        sku: prodForm.sku,
        status: calculatedStatus,
        image: defaultImg
      } : p));
      showToast('Product updated successfully!', 'success');
      logActivity('Updated Product', prodForm.name);
    } else {
      // New Product Mode
      const newId = `PROD-${Math.floor(100 + Math.random() * 900)}`;
      const newProduct = {
        id: newId,
        name: prodForm.name,
        category: prodForm.category,
        price: priceNum,
        cryptoPrice: {
          ETH: (priceNum / 3200).toFixed(4),
          USDT: priceNum.toString(),
          BTC: (priceNum / 65000).toFixed(5)
        },
        stock: stockNum,
        minStock: minStockNum,
        sku: prodForm.sku,
        status: calculatedStatus,
        image: defaultImg
      };
      setProducts(prev => [newProduct, ...prev]);
      showToast('Product added successfully to inventory!', 'success');
      logActivity('Added New Product', prodForm.name);
    }

    setShowProductModal(false);
    setEditingProduct(null);
    setProdForm({ name: '', category: 'Electronics', price: '', stock: '', minStock: '', sku: '', image: '' });
  };

  const startEditProduct = (prod) => {
    // Check permission
    if (currentRole === 'Viewer' || currentRole === 'Sales Staff') {
      showToast('Action Denied: Insufficient Role Permissions', 'error');
      return;
    }
    setEditingProduct(prod);
    setProdForm({
      name: prod.name,
      category: prod.category,
      price: prod.price,
      stock: prod.stock,
      minStock: prod.minStock,
      sku: prod.sku,
      image: prod.image
    });
    setShowProductModal(true);
  };

  const deleteProduct = (id, name) => {
    if (currentRole !== 'Super Admin') {
      showToast('Only Super Admin can delete items from inventory', 'error');
      return;
    }
    setProducts(prev => prev.filter(p => p.id !== id));
    showToast(`Product ${name} has been removed`, 'warning');
    logActivity('Deleted Product', name);
  };

  // --- SUBMIT COMPLETED SALE WITH WEB3 PAYMENT ---
  const handleProcessSale = (e) => {
    e.preventDefault();
    if (!newSale.productId || !newSale.customerId) {
      showToast('Please select a product and customer', 'error');
      return;
    }

    const prod = products.find(p => p.id === newSale.productId);
    const cust = customers.find(c => c.id === newSale.customerId);

    if (!prod) return;
    if (prod.stock < newSale.quantity) {
      showToast(`Insufficient stock! Only ${prod.stock} remaining.`, 'error');
      return;
    }

    setIsMintingTx(true);
    showToast('Initiating Smart Contract Payment Verification...', 'warning');

    setTimeout(() => {
      // Simulate blockchain confirmation after 2.5 seconds
      const finalPrice = prod.price * newSale.quantity;
      const cryptoUsed = newSale.cryptoCurrency;
      const cryptoAmount = prod.cryptoPrice[cryptoUsed] * newSale.quantity;

      // Update stock
      setProducts(prev => prev.map(p => {
        if (p.id === prod.id) {
          const updatedStock = p.stock - newSale.quantity;
          let newStat = 'In Stock';
          if (updatedStock === 0) newStat = 'Out of Stock';
          else if (updatedStock <= p.minStock) newStat = 'Low Stock';
          return { ...p, stock: updatedStock, status: newStat };
        }
        return p;
      }));

      // Create Sale Record
      const newTxHash = '0x' + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
      const blockNum = 20119284 + sales.length;
      
      const saleRecord = {
        id: `TXN-${Math.floor(9000 + Math.random() * 999)}`,
        product: prod.name,
        quantity: newSale.quantity,
        total: finalPrice,
        currency: cryptoUsed,
        customer: cust.name,
        date: new Date().toISOString().replace('T', ' ').substring(0, 16),
        status: 'Confirmed',
        block: blockNum,
        txHash: `${newTxHash.substring(0, 6)}...${newTxHash.substring(34)}`
      };

      setSales(prev => [saleRecord, ...prev]);

      // Add to blockchain log
      setTxHistory(prev => [{
        hash: newTxHash,
        block: blockNum,
        method: 'VerifyPayment',
        value: `${cryptoAmount.toFixed(4)} ${cryptoUsed}`,
        status: 'Success'
      }, ...prev]);

      // Update customer total spend
      setCustomers(prev => prev.map(c => {
        if (c.id === cust.id) {
          return { ...c, totalOrders: c.totalOrders + 1, totalSpent: c.totalSpent + finalPrice };
        }
        return c;
      }));

      setIsMintingTx(false);
      showToast('Payment Verified & Secured via Smart Contract!', 'success');
      logActivity('Processed Crypto Sale', `${prod.name} (Qty: ${newSale.quantity})`);

      // Reset Wizard
      setNewSale({ productId: '', quantity: 1, customerId: '', cryptoCurrency: 'USDT' });
    }, 2000);
  };

  // --- TELEGRAM SIMULATOR ENGINE ---
  const handleTgBotCommand = (text) => {
    const userMsg = { sender: 'user', text, time: new Date().toTimeString().substring(0,5) };
    setBotMessages(prev => [...prev, userMsg]);

    setTimeout(() => {
      let response = '';
      const cmd = text.toLowerCase().trim();

      if (cmd === '/start') {
        response = `🤖 Welcome to *RIM Store Telegram Integration*!\n\nUse security keys to authorize your store. Supported operations:\n👉 \`/inventory\` - Live stock report\n👉 \`/lowstock\` - Critical low stock warnings\n👉 \`/reports\` - Generated analytics summary\n👉 \`/addsale_sim\` - Record automated trade`;
      } else if (cmd === '/inventory') {
        const prodLines = products.map(p => `• *${p.name}*: ${p.stock} units (${p.status})`).join('\n');
        response = `📦 *Real-Time RIM Store Stock Status:*\n\n${prodLines}\n\n_Connected Store: ${currentStore}_`;
      } else if (cmd === '/lowstock') {
        const lowItems = products.filter(p => p.stock <= p.minStock);
        if (lowItems.length === 0) {
          response = `✅ All inventory items are well above safety margins. Good job!`;
        } else {
          response = `⚠️ *Low Stock Warnings Raised:*\n\n` + lowItems.map(p => `• *${p.name}*: ${p.stock} Left! (Min threshold: ${p.minStock})`).join('\n') + `\n\n📢 Please trigger restock with suppliers soon.`;
        }
      } else if (cmd === '/reports') {
        const totalRev = sales.reduce((acc, curr) => acc + curr.total, 0);
        response = `📈 *RIM Store Sales Performance Snapshot*\n\n⏱️ Period: Daily/Weekly\n💵 Gross Revenue: *$${totalRev.toLocaleString()} USD*\n🛍️ Completed Orders: *${sales.length}*\n⛓️ Smart Contract Settlements: *100% Verified*`;
      } else if (cmd.startsWith('/addsale_sim')) {
        // Quick simulate sale
        const firstProd = products[0];
        response = `✅ *Simulated Sale Logged via TG Bot!*\n\n• Item: ${firstProd.name}\n• Quantity: 1 unit\n• Equivalent Value: $${firstProd.price}\n• Status: Web3 Smart Contract verification pending next block...`;
        
        // Log sale in system after delay
        setTimeout(() => {
          const fakeSale = {
            id: `TXN-TG-${Math.floor(100 + Math.random() * 900)}`,
            product: firstProd.name,
            quantity: 1,
            total: firstProd.price,
            currency: 'USDT',
            customer: 'Telegram Customer',
            date: new Date().toISOString().replace('T', ' ').substring(0, 16),
            status: 'Confirmed',
            block: 20119300,
            txHash: '0xtg99...a88c'
          };
          setSales(prev => [fakeSale, ...prev]);
          logActivity('TG Bot Sale Registered', firstProd.name);
          showToast(`Sale via Telegram logged: ${firstProd.name}`, 'success');
        }, 1500);
      } else {
        response = `❓ Command not recognized. Try typing:\n/inventory\n/lowstock\n/reports\n/addsale_sim`;
      }

      setBotMessages(prev => [...prev, {
        sender: 'bot',
        text: response,
        time: new Date().toTimeString().substring(0,5)
      }]);
    }, 1000);
  };

  const handleSendBotMsg = (e) => {
    e.preventDefault();
    if (!botInput.trim()) return;
    handleTgBotCommand(botInput);
    setBotInput('');
  };

  // --- BARCODE/QR SCANNER SIMULATOR ---
  const handleSimulateScan = (scannedSku) => {
    setScannedResult(scannedSku);
    const found = products.find(p => p.sku === scannedSku);
    if (found) {
      showToast(`SKU Found: ${found.name}`, 'success');
      // Set to fields or display
      setProdForm({
        name: found.name,
        category: found.category,
        price: found.price,
        stock: found.stock,
        minStock: found.minStock,
        sku: found.sku,
        image: found.image
      });
      setEditingProduct(found);
      setShowProductModal(true);
    } else {
      showToast('SKU not found. Ready to register as new product.', 'info');
      setProdForm({
        name: 'New Scanned Item',
        category: 'Electronics',
        price: '',
        stock: '1',
        minStock: '5',
        sku: scannedSku,
        image: ''
      });
      setEditingProduct(null);
      setShowProductModal(true);
    }
    setShowBarcodeScanner(false);
  };

  // --- SYSTEM UTILS ---
  const triggerBackup = () => {
    const backupData = JSON.stringify({ products, sales, customers, suppliers, auditLogs, txHistory });
    const blob = new Blob([backupData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `RIM_Store_Backup_${new Date().toISOString().substring(0,10)}.json`;
    link.click();
    showToast('Secure local backup generated & downloaded!', 'success');
    logActivity('Executed Database Backup', 'JSON Export');
  };

  const triggerExportCSV = (dataType) => {
    showToast(`Generating optimized ${dataType} CSV Report...`, 'success');
    logActivity('Exported Report', `${dataType} CSV`);
  };

  // --- DERIVED METRICS ---
  const totalProducts = products.length;
  const currentStockValue = products.reduce((acc, p) => acc + (p.price * p.stock), 0);
  const totalSalesCount = sales.length;
  const totalRevenue = sales.reduce((acc, s) => acc + s.total, 0);
  const lowStockCount = products.filter(p => p.stock <= p.minStock && p.stock > 0).length;
  const outOfStockCount = products.filter(p => p.stock === 0).length;

  return (
    <div className={`min-h-screen font-sans ${theme === 'dark' ? 'bg-[#0b0f19] text-gray-100' : 'bg-gray-50 text-gray-900'}`}>
      
      {/* Toast Alert Drawer */}
      <div className="fixed top-5 right-5 z-50 flex flex-col gap-2 max-w-sm pointer-events-none">
        {toasts.map((t) => (
          <div key={t.id} className={`p-4 rounded-xl shadow-2xl border flex items-center gap-3 animate-slide-in pointer-events-auto ${
            t.type === 'success' ? 'bg-emerald-950/90 text-emerald-300 border-emerald-800' :
            t.type === 'warning' ? 'bg-amber-950/90 text-amber-300 border-amber-800' :
            t.type === 'error' ? 'bg-rose-950/90 text-rose-300 border-rose-800' :
            'bg-zinc-900/95 text-sky-300 border-zinc-800'
          }`}>
            {t.type === 'success' && <CheckCircle className="h-5 w-5 shrink-0 text-emerald-400" />}
            {t.type === 'warning' && <AlertTriangle className="h-5 w-5 shrink-0 text-amber-400" />}
            {t.type === 'error' && <X className="h-5 w-5 shrink-0 text-rose-400" />}
            <span className="text-sm font-medium">{t.message}</span>
          </div>
        ))}
      </div>

      <div className="flex h-screen overflow-hidden">
        
        {/* SIDE NAV BAR */}
        <aside className={`w-64 border-r hidden md:flex flex-col shrink-0 ${theme === 'dark' ? 'bg-[#111827] border-gray-800' : 'bg-white border-gray-200'}`}>
          <div className="p-6 flex items-center gap-3 border-b border-inherit">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-blue-500 to-teal-400 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Layers className="h-5 w-5 text-white animate-pulse" />
            </div>
            <div>
              <h1 className="font-extrabold tracking-wide text-lg bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
                RIM Store
              </h1>
              <span className="text-xs font-semibold text-emerald-400 tracking-widest flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                WEB3 LIVE
              </span>
            </div>
          </div>

          <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
            <p className="px-3 text-[10px] font-bold tracking-wider uppercase text-gray-500">Inventory Core</p>
            
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === 'dashboard'
                  ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-lg shadow-indigo-600/10'
                  : 'text-gray-400 hover:bg-gray-800/40 hover:text-gray-200'
              }`}
            >
              <LayoutDashboard className="h-4.5 w-4.5" />
              Realtime Dashboard
            </button>

            <button
              onClick={() => setActiveTab('products')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === 'products'
                  ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-lg shadow-indigo-600/10'
                  : 'text-gray-400 hover:bg-gray-800/40 hover:text-gray-200'
              }`}
            >
              <Package className="h-4.5 w-4.5" />
              Products & Stock
              {lowStockCount > 0 && (
                <span className="ml-auto bg-amber-500/20 text-amber-400 text-xs px-2 py-0.5 rounded-full font-bold">
                  {lowStockCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('sales')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === 'sales'
                  ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-lg shadow-indigo-600/10'
                  : 'text-gray-400 hover:bg-gray-800/40 hover:text-gray-200'
              }`}
            >
              <ShoppingCart className="h-4.5 w-4.5" />
              Sales & Purchases
            </button>

            <p className="px-3 pt-4 text-[10px] font-bold tracking-wider uppercase text-gray-500">Integrations</p>

            <button
              onClick={() => setActiveTab('telegram')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all relative ${
                activeTab === 'telegram'
                  ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-lg shadow-indigo-600/10'
                  : 'text-gray-400 hover:bg-gray-800/40 hover:text-gray-200'
              }`}
            >
              <Send className="h-4.5 w-4.5 text-sky-400" />
              Telegram Bot Simulator
              <span className="absolute right-3 top-2.5 h-2 w-2 rounded-full bg-emerald-500"></span>
            </button>

            <button
              onClick={() => setActiveTab('web3')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === 'web3'
                  ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-lg shadow-indigo-600/10'
                  : 'text-gray-400 hover:bg-gray-800/40 hover:text-gray-200'
              }`}
            >
              <Wallet className="h-4.5 w-4.5 text-purple-400" />
              Web3 Settlement Hub
            </button>

            <p className="px-3 pt-4 text-[10px] font-bold tracking-wider uppercase text-gray-500">Directories</p>

            <button
              onClick={() => setActiveTab('contacts')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === 'contacts'
                  ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-lg shadow-indigo-600/10'
                  : 'text-gray-400 hover:bg-gray-800/40 hover:text-gray-200'
              }`}
            >
              <Users className="h-4.5 w-4.5" />
              Customers & Suppliers
            </button>

            <button
              onClick={() => setActiveTab('logs')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === 'logs'
                  ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-lg shadow-indigo-600/10'
                  : 'text-gray-400 hover:bg-gray-800/40 hover:text-gray-200'
              }`}
            >
              <History className="h-4.5 w-4.5" />
              Audit Logs & Security
            </button>
          </nav>

          <div className="p-4 border-t border-inherit">
            <div className="p-3 bg-indigo-950/40 border border-indigo-800/30 rounded-xl">
              <div className="flex items-center gap-2 mb-1.5">
                <Briefcase className="h-4 w-4 text-indigo-400" />
                <span className="text-xs font-semibold text-indigo-200">System Role</span>
              </div>
              <select
                value={currentRole}
                onChange={(e) => {
                  setCurrentRole(e.target.value);
                  showToast(`Switched Role to ${e.target.value}`, 'info');
                  logActivity('Switched System Role', e.target.value);
                }}
                className="w-full text-xs bg-indigo-950/80 border border-indigo-800/40 text-gray-300 rounded p-1.5 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              >
                <option value="Super Admin">Super Admin</option>
                <option value="Store Manager">Store Manager</option>
                <option value="Sales Staff">Sales Staff</option>
                <option value="Viewer">Viewer (Read-Only)</option>
              </select>
            </div>
          </div>
        </aside>

        {/* MAIN BODY AREA */}
        <main className="flex-1 flex flex-col overflow-y-auto focus:outline-none">
          
          {/* TOP BAR / HEADER */}
          <header className={`px-6 py-4 flex items-center justify-between border-b shrink-0 ${theme === 'dark' ? 'bg-[#111827] border-gray-800' : 'bg-white border-gray-200'}`}>
            <div className="flex items-center gap-4">
              {/* Store switcher */}
              <div className="flex items-center gap-2">
                <Sliders className="h-4 w-4 text-indigo-500" />
                <select
                  value={currentStore}
                  onChange={(e) => {
                    setCurrentStore(e.target.value);
                    showToast(`Switched Store to ${e.target.value}`, 'info');
                  }}
                  className="bg-transparent border-none text-sm font-bold focus:outline-none focus:ring-0 cursor-pointer"
                >
                  <option value="Rim Store Main (London)">Rim Store London</option>
                  <option value="Rim Store Dubai VIP">Rim Store Dubai</option>
                  <option value="Rim Store Tokyo Web3 Base">Rim Store Tokyo</option>
                </select>
              </div>
            </div>

            {/* Top Bar Quick Controls */}
            <div className="flex items-center gap-3">
              
              {/* Theme toggle */}
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className={`p-2 rounded-xl border transition-colors ${theme === 'dark' ? 'border-gray-800 text-amber-400 hover:bg-gray-800/50' : 'border-gray-200 text-indigo-600 hover:bg-gray-100'}`}
                title="Toggle visual theme"
              >
                {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>

              {/* Live Low Stock Notify Bell */}
              <div className="relative">
                <button
                  onClick={() => {
                    if (lowStockCount > 0) {
                      setActiveTab('products');
                      setProductFilter('Low Stock');
                      showToast(`Viewing ${lowStockCount} items requiring restocking`, 'info');
                    } else {
                      showToast('All items perfectly stocked!', 'success');
                    }
                  }}
                  className={`p-2 rounded-xl border transition-colors ${theme === 'dark' ? 'border-gray-800 hover:bg-gray-800/50' : 'border-gray-200 hover:bg-gray-100'} ${lowStockCount > 0 ? 'text-amber-400 animate-bounce' : 'text-gray-400'}`}
                >
                  <Bell className="h-4 w-4" />
                  {lowStockCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[9px] font-extrabold h-4 w-4 rounded-full flex items-center justify-center">
                      {lowStockCount}
                    </span>
                  )}
                </button>
              </div>

              {/* Web3 Connect Button */}
              <button
                onClick={connectWallet}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all border ${
                  walletConnected
                    ? 'bg-gradient-to-r from-emerald-900 to-emerald-950 text-emerald-300 border-emerald-700'
                    : 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white border-transparent hover:opacity-95'
                }`}
              >
                <Wallet className="h-3.5 w-3.5" />
                {walletConnected
                  ? `${walletAddress.substring(0,6)}...${walletAddress.substring(36)} (${walletBalance} ETH)`
                  : 'Connect Wallet'}
              </button>
            </div>
          </header>

          {/* MAIN CONTAINER FOR DYNAMIC CONTENT VIEWS */}
          <div className="flex-1 p-6 space-y-6">

            {/* TAB: REALTIME DASHBOARD */}
            {activeTab === 'dashboard' && (
              <div className="space-y-6">
                
                {/* Banner Status */}
                <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-blue-950 border border-indigo-800/30 rounded-2xl p-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 h-40 w-40 bg-indigo-500/10 blur-3xl rounded-full"></div>
                  <div className="absolute bottom-0 left-1/3 h-24 w-24 bg-blue-500/10 blur-2xl rounded-full"></div>
                  <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                      <h2 className="text-xl md:text-2xl font-black text-white tracking-wide">
                        Web3 Inventory Control & Sales Hub
                      </h2>
                      <p className="text-sm text-gray-400 mt-1 max-w-xl">
                        Monitor live stock levels across 3 continents, process cryptographic smart contract payments securely, and manage customer accounts in real-time.
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={triggerBackup}
                        className="bg-indigo-900/60 hover:bg-indigo-900 text-white border border-indigo-700 px-4 py-2 rounded-xl text-xs font-medium flex items-center gap-2 transition-all"
                      >
                        <Database className="h-3.5 w-3.5" />
                        Download Backup
                      </button>
                      <button
                        onClick={() => {
                          setShowBarcodeScanner(true);
                          showToast('Starting barcode reader simulation...', 'info');
                        }}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs font-medium flex items-center gap-2 transition-all"
                      >
                        <QrCode className="h-3.5 w-3.5" />
                        Scan SKU
                      </button>
                    </div>
                  </div>
                </div>

                {/* KPI Metrics row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className={`p-5 rounded-2xl border ${theme === 'dark' ? 'bg-[#111827] border-gray-800' : 'bg-white border-gray-200'}`}>
                    <div className="flex items-center justify-between text-gray-400 text-xs font-bold uppercase tracking-wider">
                      <span>Total Registered Products</span>
                      <Package className="h-5 w-5 text-indigo-500" />
                    </div>
                    <div className="text-2xl font-extrabold mt-2 tracking-tight">
                      {totalProducts} Items
                    </div>
                    <div className="text-xs text-gray-500 mt-1 flex items-center gap-1.5">
                      <span className="text-emerald-400 font-bold">100% synchronized</span> across nodes
                    </div>
                  </div>

                  <div className={`p-5 rounded-2xl border ${theme === 'dark' ? 'bg-[#111827] border-gray-800' : 'bg-white border-gray-200'}`}>
                    <div className="flex items-center justify-between text-gray-400 text-xs font-bold uppercase tracking-wider">
                      <span>Live Stock Valuation</span>
                      <TrendingUp className="h-5 w-5 text-emerald-500" />
                    </div>
                    <div className="text-2xl font-extrabold mt-2 tracking-tight">
                      ${currentStockValue.toLocaleString()} USD
                    </div>
                    <div className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                      <span className="text-indigo-400 font-bold">ETH/USDT base pricing</span>
                    </div>
                  </div>

                  <div className={`p-5 rounded-2xl border ${theme === 'dark' ? 'bg-[#111827] border-gray-800' : 'bg-white border-gray-200'}`}>
                    <div className="flex items-center justify-between text-gray-400 text-xs font-bold uppercase tracking-wider">
                      <span>Completed Transactions</span>
                      <ShoppingCart className="h-5 w-5 text-blue-500" />
                    </div>
                    <div className="text-2xl font-extrabold mt-2 tracking-tight">
                      {totalSalesCount} Orders
                    </div>
                    <div className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                      <span className="text-emerald-400 font-bold">+12% growth</span> this calendar cycle
                    </div>
                  </div>

                  <div className={`p-5 rounded-2xl border ${theme === 'dark' ? 'bg-[#111827] border-gray-800' : 'bg-white border-gray-200'}`}>
                    <div className="flex items-center justify-between text-gray-400 text-xs font-bold uppercase tracking-wider">
                      <span>Gross Sales Revenue</span>
                      <Wallet className="h-5 w-5 text-purple-500" />
                    </div>
                    <div className="text-2xl font-extrabold mt-2 tracking-tight text-emerald-400">
                      ${totalRevenue.toLocaleString()} USD
                    </div>
                    <div className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                      <span className="text-purple-400 font-bold">Settled via Smart Contracts</span>
                    </div>
                  </div>
                </div>

                {/* Dashboard Secondary Grid: Alerts + Interactive Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  
                  {/* Interactive Chart Simulator */}
                  <div className={`lg:col-span-2 p-5 rounded-2xl border flex flex-col justify-between ${theme === 'dark' ? 'bg-[#111827] border-gray-800' : 'bg-white border-gray-200'}`}>
                    <div>
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-base">Weekly Settlement Flow</h3>
                          <p className="text-xs text-gray-400">Realtime network gas/payment volume</p>
                        </div>
                        <div className="flex gap-2">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-500/15 text-indigo-400">
                            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500"></span>
                            Ethereum
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/15 text-emerald-400">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                            Stablecoins
                          </span>
                        </div>
                      </div>

                      {/* Pure SVG Custom Chart Visualization */}
                      <div className="mt-6 h-48 relative flex items-end">
                        <svg className="w-full h-full" viewBox="0 0 400 150">
                          {/* Grid lines */}
                          <line x1="0" y1="30" x2="400" y2="30" stroke="#374151" strokeDasharray="3,3" strokeWidth="0.5" />
                          <line x1="0" y1="75" x2="400" y2="75" stroke="#374151" strokeDasharray="3,3" strokeWidth="0.5" />
                          <line x1="0" y1="120" x2="400" y2="120" stroke="#374151" strokeDasharray="3,3" strokeWidth="0.5" />
                          
                          {/* Ethereum Line (Blue) */}
                          <path
                            d="M 10,120 Q 80,90 150,50 T 290,110 T 400,20"
                            fill="none"
                            stroke="#6366f1"
                            strokeWidth="3"
                            className="transition-all duration-1000"
                          />
                          {/* Gradient fill */}
                          <path
                            d="M 10,120 Q 80,90 150,50 T 290,110 T 400,20 L 400,150 L 10,150 Z"
                            fill="url(#ethGrad)"
                            opacity="0.15"
                          />

                          {/* Stablecoin Line (Emerald) */}
                          <path
                            d="M 10,140 Q 80,120 150,90 T 290,40 T 400,50"
                            fill="none"
                            stroke="#10b981"
                            strokeWidth="3"
                          />

                          {/* Gradients */}
                          <defs>
                            <linearGradient id="ethGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                              <stop offset="0%" stopColor="#6366f1" />
                              <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
                            </linearGradient>
                          </defs>
                        </svg>

                        {/* Chart X labels */}
                        <div className="absolute bottom-0 left-0 right-0 flex justify-between px-2 text-[10px] text-gray-500">
                          <span>Mon</span>
                          <span>Tue</span>
                          <span>Wed</span>
                          <span>Thu</span>
                          <span>Fri</span>
                          <span>Sat</span>
                          <span>Sun (Today)</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-gray-800/60 flex items-center justify-between text-xs text-gray-400">
                      <span>Total nodes connected: 18/18 verified</span>
                      <span className="text-emerald-400 font-semibold">Live sync lag: 1.2s</span>
                    </div>
                  </div>

                  {/* Alerts & Critical Stock Level Panel */}
                  <div className={`p-5 rounded-2xl border flex flex-col justify-between ${theme === 'dark' ? 'bg-[#111827] border-gray-800' : 'bg-white border-gray-200'}`}>
                    <div>
                      <h3 className="font-bold text-base flex items-center gap-2 text-amber-500">
                        <AlertTriangle className="h-5 w-5" />
                        Live Inventory Alert Panel
                      </h3>
                      <p className="text-xs text-gray-400 mt-0.5">Critical stock levels requiring immediate action</p>

                      <div className="mt-4 space-y-3">
                        {/* Render Out of Stock items first */}
                        {products.filter(p => p.stock === 0).map(p => (
                          <div key={p.id} className="p-3 bg-rose-950/20 border border-rose-800/40 rounded-xl flex items-center justify-between">
                            <div className="flex items-center gap-2.5">
                              <span className="h-2 w-2 rounded-full bg-rose-500 animate-ping"></span>
                              <div>
                                <h4 className="text-xs font-bold text-gray-200">{p.name}</h4>
                                <span className="text-[10px] text-rose-400 font-semibold uppercase">Out of Stock (0 Left)</span>
                              </div>
                            </div>
                            <button
                              onClick={() => startEditProduct(p)}
                              className="text-[10px] bg-rose-900/60 hover:bg-rose-900 text-rose-200 px-2 py-1 rounded"
                            >
                              Restock
                            </button>
                          </div>
                        ))}

                        {/* Render Low Stock items */}
                        {products.filter(p => p.stock <= p.minStock && p.stock > 0).map(p => (
                          <div key={p.id} className="p-3 bg-amber-950/20 border border-amber-800/40 rounded-xl flex items-center justify-between">
                            <div className="flex items-center gap-2.5">
                              <span className="h-2 w-2 rounded-full bg-amber-500"></span>
                              <div>
                                <h4 className="text-xs font-bold text-gray-200">{p.name}</h4>
                                <span className="text-[10px] text-amber-400 font-semibold uppercase">{p.stock} Left (Min: {p.minStock})</span>
                              </div>
                            </div>
                            <button
                              onClick={() => startEditProduct(p)}
                              className="text-[10px] bg-amber-900/60 hover:bg-amber-900 text-amber-200 px-2 py-1 rounded"
                            >
                              Restock
                            </button>
                          </div>
                        ))}

                        {products.filter(p => p.stock <= p.minStock).length === 0 && (
                          <div className="py-8 text-center text-gray-500 text-xs">
                            🎉 No inventory alerts detected. All stock levels are perfect!
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="text-xs text-indigo-400 mt-4 underline cursor-pointer text-center" onClick={() => { setActiveTab('products'); setProductFilter('Low Stock'); }}>
                      View full inventory metrics &rarr;
                    </div>
                  </div>

                </div>

                {/* Dashboard Bottom Section: Recent transactions preview */}
                <div className={`p-5 rounded-2xl border ${theme === 'dark' ? 'bg-[#111827] border-gray-800' : 'bg-white border-gray-200'}`}>
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <h3 className="font-bold text-base">Recent Ledger Settlements</h3>
                      <p className="text-xs text-gray-400">Verifiably secured sales records</p>
                    </div>
                    <button
                      onClick={() => setActiveTab('sales')}
                      className="text-xs text-indigo-400 hover:underline flex items-center gap-1"
                    >
                      All Sales <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-gray-800 text-gray-400">
                          <th className="py-2.5">Order ID</th>
                          <th className="py-2.5">Asset / Product</th>
                          <th className="py-2.5">Purchaser</th>
                          <th className="py-2.5">Date</th>
                          <th className="py-2.5 text-right">Value (Crypto settled)</th>
                          <th className="py-2.5 text-center">Receipt Link</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-800/40">
                        {sales.slice(0, 3).map((s) => (
                          <tr key={s.id} className="hover:bg-gray-800/20">
                            <td className="py-3 font-semibold text-gray-300">{s.id}</td>
                            <td className="py-3">
                              <span className="font-medium text-gray-200">{s.product}</span>
                              <span className="block text-[10px] text-gray-500">Qty: {s.quantity}</span>
                            </td>
                            <td className="py-3 text-gray-400">{s.customer}</td>
                            <td className="py-3 text-gray-500">{s.date}</td>
                            <td className="py-3 text-right font-mono font-bold text-emerald-400">
                              {s.currency === 'USDT' ? `$${s.total.toLocaleString()}` : `${s.currency} Equivalent`}
                            </td>
                            <td className="py-3 text-center">
                              <span className="inline-flex items-center gap-1 text-[10px] text-indigo-400 hover:underline cursor-pointer bg-indigo-950/40 px-2 py-0.5 rounded border border-indigo-900/40">
                                {s.txHash} <ExternalLink className="h-3 w-3" />
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            )}


            {/* TAB: PRODUCTS & STOCK */}
            {activeTab === 'products' && (
              <div className="space-y-6">
                
                {/* Search, Filter, and Add row */}
                <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4">
                  <div className="flex-1 flex items-center gap-2 max-w-md relative">
                    <Search className="absolute left-3.5 h-4.5 w-4.5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search name, SKU, or category..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className={`w-full pl-10 pr-4 py-2 rounded-xl text-sm border focus:outline-none focus:ring-1 focus:ring-indigo-500 ${
                        theme === 'dark' ? 'bg-[#111827] border-gray-800 text-white' : 'bg-white border-gray-200 text-gray-900'
                      }`}
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    {['All', 'In Stock', 'Low Stock', 'Out of Stock'].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setProductFilter(cat)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                          productFilter === cat
                            ? 'bg-indigo-600 text-white shadow-md'
                            : theme === 'dark' ? 'bg-[#111827] hover:bg-gray-800 text-gray-400' : 'bg-white border border-gray-200 hover:bg-gray-50 text-gray-600'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => {
                      if (currentRole === 'Viewer' || currentRole === 'Sales Staff') {
                        showToast('Access Denied: Only Store Managers or Admins can register items', 'error');
                        return;
                      }
                      setEditingProduct(null);
                      setProdForm({ name: '', category: 'Electronics', price: '', stock: '', minStock: '', sku: '', image: '' });
                      setShowProductModal(true);
                    }}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all self-end sm:self-auto"
                  >
                    <Plus className="h-4 w-4" /> Add Product
                  </button>
                </div>

                {/* Products Grid list */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {products
                    .filter(p => {
                      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.sku.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase());
                      if (productFilter === 'All') return matchesSearch;
                      return p.status === productFilter && matchesSearch;
                    })
                    .map((p) => (
                      <div
                        key={p.id}
                        className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition-all hover:shadow-xl ${
                          theme === 'dark' ? 'bg-[#111827] border-gray-800/80 hover:border-gray-700' : 'bg-white border-gray-200'
                        }`}
                      >
                        <div className="p-5">
                          {/* Image and Header row */}
                          <div className="flex gap-4">
                            <img
                              src={p.image}
                              alt={p.name}
                              onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=150'; }}
                              className="w-16 h-16 rounded-xl object-cover shrink-0 border border-gray-800/40"
                            />
                            <div className="min-w-0">
                              <span className="text-[10px] bg-indigo-500/10 text-indigo-400 font-bold px-2 py-0.5 rounded-full uppercase">
                                {p.category}
                              </span>
                              <h3 className="font-extrabold text-sm text-gray-100 mt-1 truncate" title={p.name}>
                                {p.name}
                              </h3>
                              <span className="text-[11px] text-gray-500 font-mono">SKU: {p.sku}</span>
                            </div>
                          </div>

                          {/* Inventory / Stock Levels Section */}
                          <div className="mt-5 space-y-2">
                            <div className="flex justify-between text-xs">
                              <span className="text-gray-400">Current Stock:</span>
                              <span className={`font-bold ${
                                p.status === 'Out of Stock' ? 'text-rose-500' :
                                p.status === 'Low Stock' ? 'text-amber-500' : 'text-emerald-400'
                              }`}>{p.stock} Units left</span>
                            </div>

                            {/* Progress bar visualizer */}
                            <div className="w-full bg-gray-800 h-2 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full transition-all duration-500 ${
                                  p.status === 'Out of Stock' ? 'w-0 bg-rose-600' :
                                  p.status === 'Low Stock' ? 'w-1/4 bg-amber-500' : 'w-2/3 bg-emerald-500'
                                }`}
                              ></div>
                            </div>

                            <div className="flex justify-between items-center text-[10px] text-gray-500 pt-1">
                              <span>Low Stock Threshold: {p.minStock}</span>
                              <span className={`px-2 py-0.5 rounded font-extrabold uppercase ${
                                p.status === 'Out of Stock' ? 'bg-rose-500/15 text-rose-400' :
                                p.status === 'Low Stock' ? 'bg-amber-500/15 text-amber-400' : 'bg-emerald-500/15 text-emerald-400'
                              }`}>{p.status}</span>
                            </div>
                          </div>
                        </div>

                        {/* Cryptocurrent Price Matrix / Actions Footer */}
                        <div className="px-5 py-4 bg-gray-900/40 border-t border-gray-800/60 flex items-center justify-between">
                          <div>
                            <span className="text-[10px] text-gray-500 block">Base Price:</span>
                            <span className="text-base font-black text-white">${p.price.toLocaleString()}</span>
                            
                            {/* Crypro equivalencies tooltips */}
                            <div className="flex gap-2 mt-1">
                              <span className="text-[9px] bg-slate-800 text-purple-300 px-1 py-0.25 rounded" title="ETH amount">
                                Ξ {p.cryptoPrice.ETH} ETH
                              </span>
                              <span className="text-[9px] bg-slate-800 text-emerald-300 px-1 py-0.25 rounded" title="USDT amount">
                                ₮ {p.cryptoPrice.USDT} USDT
                              </span>
                            </div>
                          </div>

                          <div className="flex gap-2">
                            <button
                              onClick={() => startEditProduct(p)}
                              className="p-2 rounded bg-indigo-950 hover:bg-indigo-900 text-indigo-400 transition-colors"
                              title="Edit product"
                            >
                              <Edit className="h-4.5 w-4.5" />
                            </button>
                            <button
                              onClick={() => deleteProduct(p.id, p.name)}
                              className="p-2 rounded bg-rose-950/80 hover:bg-rose-900 text-rose-400 transition-colors"
                              title="Delete product"
                            >
                              <Trash className="h-4.5 w-4.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>

              </div>
            )}


            {/* TAB: SALES & PURCHASES (WIZARD + TABLE) */}
            {activeTab === 'sales' && (
              <div className="space-y-6">
                
                {/* Sales dynamic setup wizard with Smart Contract simulations */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  
                  {/* Create simulated Crypto Sale form */}
                  <div className={`p-5 rounded-2xl border lg:col-span-1 ${theme === 'dark' ? 'bg-[#111827] border-gray-800' : 'bg-white border-gray-200'}`}>
                    <h3 className="font-bold text-base flex items-center gap-2">
                      <ShoppingCart className="h-5 w-5 text-indigo-500" />
                      Create New Web3 Sale
                    </h3>
                    <p className="text-xs text-gray-400 mt-0.5">Settle instant crypto client invoices</p>

                    <form onSubmit={handleProcessSale} className="mt-4 space-y-4">
                      
                      <div>
                        <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Select Product</label>
                        <select
                          value={newSale.productId}
                          onChange={(e) => setNewSale({ ...newSale, productId: e.target.value })}
                          className="w-full bg-slate-900/80 border border-gray-800 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 text-gray-100"
                        >
                          <option value="">-- Choose Product to sell --</option>
                          {products.map(p => (
                            <option key={p.id} value={p.id} disabled={p.stock === 0}>
                              {p.name} (${p.price} | Stock: {p.stock}) {p.stock === 0 ? '(OUT OF STOCK)' : ''}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Quantity</label>
                          <input
                            type="number"
                            min="1"
                            value={newSale.quantity}
                            onChange={(e) => setNewSale({ ...newSale, quantity: parseInt(e.target.value) || 1 })}
                            className="w-full bg-slate-900/80 border border-gray-800 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 text-gray-100"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Currency Network</label>
                          <select
                            value={newSale.cryptoCurrency}
                            onChange={(e) => setNewSale({ ...newSale, cryptoCurrency: e.target.value })}
                            className="w-full bg-slate-900/80 border border-gray-800 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 text-gray-100"
                          >
                            <option value="USDT">USDT (Stable)</option>
                            <option value="ETH">ETH (Ethereum)</option>
                            <option value="BTC">BTC (Bitcoin)</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Client Address Profile</label>
                        <select
                          value={newSale.customerId}
                          onChange={(e) => setNewSale({ ...newSale, customerId: e.target.value })}
                          className="w-full bg-slate-900/80 border border-gray-800 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 text-gray-100"
                        >
                          <option value="">-- Select Wallet Account --</option>
                          {customers.map(c => (
                            <option key={c.id} value={c.id}>
                              {c.name} ({c.wallet.substring(0,6)}...{c.wallet.substring(38)})
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Display live estimate */}
                      {newSale.productId && (
                        <div className="p-3.5 bg-slate-950 rounded-xl border border-gray-800 text-xs">
                          <div className="flex justify-between mb-1 text-gray-400">
                            <span>Unit Base price:</span>
                            <span>${(products.find(p => p.id === newSale.productId)?.price || 0).toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between font-bold text-gray-100 border-t border-gray-800/80 pt-1.5">
                            <span>Invoice Total:</span>
                            <span className="text-emerald-400">
                              ${((products.find(p => p.id === newSale.productId)?.price || 0) * newSale.quantity).toLocaleString()} USD
                            </span>
                          </div>
                          <p className="text-[10px] text-gray-500 mt-1.5 leading-relaxed">
                            💡 System triggers an asynchronous on-chain event calling <code>RIMVerificationRegistry.sol</code> to settle block validation.
                          </p>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={isMintingTx}
                        className={`w-full py-3 rounded-xl font-bold text-xs uppercase tracking-wide flex items-center justify-center gap-2 transition-all ${
                          isMintingTx
                            ? 'bg-amber-600/50 text-amber-200 cursor-not-allowed'
                            : 'bg-gradient-to-r from-emerald-600 to-teal-500 hover:opacity-95 text-white shadow-lg'
                        }`}
                      >
                        {isMintingTx ? (
                          <>
                            <RefreshCw className="h-4 w-4 animate-spin" />
                            Verifying Blocks...
                          </>
                        ) : (
                          <>
                            <Wallet className="h-4 w-4" />
                            Process Crypto Settlement
                          </>
                        )}
                      </button>
                    </form>
                  </div>

                  {/* Ledger History List */}
                  <div className={`p-5 rounded-2xl border lg:col-span-2 ${theme === 'dark' ? 'bg-[#111827] border-gray-800' : 'bg-white border-gray-200'}`}>
                    <div className="flex justify-between items-center mb-4">
                      <div>
                        <h3 className="font-bold text-base">Cryptographic Settlement Audit Record</h3>
                        <p className="text-xs text-gray-400">Realtime system wide transaction trail</p>
                      </div>
                      <button
                        onClick={() => triggerExportCSV('Sales')}
                        className="text-xs text-indigo-400 hover:underline flex items-center gap-1.5 bg-indigo-950/40 px-3 py-1 rounded border border-indigo-900/30"
                      >
                        <Download className="h-3.5 w-3.5" /> Export Data
                      </button>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="border-b border-gray-800 text-gray-400">
                            <th className="py-2.5">TX ID</th>
                            <th className="py-2.5">Purchaser</th>
                            <th className="py-2.5">Product & Quantity</th>
                            <th className="py-2.5">Total Value</th>
                            <th className="py-2.5">Smart Contract Tx Hash</th>
                            <th className="py-2.5">State</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800/40">
                          {sales.map((s) => (
                            <tr key={s.id} className="hover:bg-gray-800/20">
                              <td className="py-3 font-semibold text-gray-300">{s.id}</td>
                              <td className="py-3 text-gray-400 font-medium">{s.customer}</td>
                              <td className="py-3">
                                <span className="font-medium text-gray-200">{s.product}</span>
                                <span className="block text-[10px] text-indigo-400">Qty: {s.quantity}</span>
                              </td>
                              <td className="py-3 font-mono font-bold text-emerald-400">
                                ${s.total.toLocaleString()}
                                <span className="block text-[10px] text-gray-500 font-sans">{s.currency} Settle</span>
                              </td>
                              <td className="py-3">
                                <span className="font-mono text-[10px] text-indigo-400 bg-slate-900 px-2 py-0.5 rounded border border-gray-800">
                                  {s.txHash}
                                </span>
                              </td>
                              <td className="py-3">
                                <span className="inline-flex items-center gap-1 text-[10px] px-2.5 py-0.5 rounded-full font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-800/30">
                                  <span className="h-1 w-1 bg-emerald-400 rounded-full animate-ping"></span>
                                  {s.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                </div>

              </div>
            )}


            {/* TAB: TELEGRAM BOT INTEGRATION SIMULATOR */}
            {activeTab === 'telegram' && (
              <div className="space-y-6">
                
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                  
                  {/* Left Column: Mobile App Simulated Interface */}
                  <div className="lg:col-span-5 flex justify-center">
                    <div className="w-full max-w-[360px] h-[640px] bg-[#0E1621] rounded-[42px] border-[8px] border-slate-800 shadow-2xl relative overflow-hidden flex flex-col justify-between">
                      {/* Speaker / Notch */}
                      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 h-5 w-32 bg-slate-800 rounded-b-xl z-20 flex justify-center items-center">
                        <div className="h-1 w-8 bg-gray-600 rounded-full"></div>
                      </div>

                      {/* Phone App Header */}
                      <div className="bg-[#17212B] pt-6 pb-3 px-4 flex items-center justify-between border-b border-gray-800 z-10">
                        <div className="flex items-center gap-2.5">
                          <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-sky-400 to-blue-600 flex items-center justify-center font-bold text-white text-xs">
                            R
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-white flex items-center gap-1">
                              RIM Store Bot
                              <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
                            </h4>
                            <span className="text-[9px] text-gray-400 block">bot verified</span>
                          </div>
                        </div>
                        <span className="text-[10px] text-sky-400 font-semibold cursor-pointer">Settings</span>
                      </div>

                      {/* Chat Messages Body */}
                      <div className="flex-1 p-4 overflow-y-auto space-y-3 flex flex-col justify-start bg-[#0E1621] scrollbar-thin">
                        {botMessages.map((msg, idx) => (
                          <div
                            key={idx}
                            className={`max-w-[85%] p-3 rounded-2xl text-xs leading-relaxed ${
                              msg.sender === 'bot'
                                ? 'bg-[#182533] text-gray-100 self-start rounded-tl-none border-l-2 border-sky-400'
                                : 'bg-[#2B5278] text-white self-end rounded-tr-none'
                            }`}
                          >
                            <p className="whitespace-pre-line">{msg.text}</p>
                            <span className="block text-[8px] text-gray-400 text-right mt-1 font-mono">{msg.time}</span>
                          </div>
                        ))}
                        <div ref={chatEndRef} />
                      </div>

                      {/* Quick Commands Tray (Highly Interactive) */}
                      <div className="bg-[#17212B] p-2 border-t border-gray-800">
                        <span className="text-[9px] text-gray-400 uppercase tracking-widest block mb-1.5 px-2 font-bold">Quick action commands</span>
                        <div className="grid grid-cols-2 gap-1.5">
                          <button
                            onClick={() => handleTgBotCommand('/inventory')}
                            className="bg-[#24303F] hover:bg-[#2e3e52] text-white text-[10px] py-1.5 rounded-lg border border-gray-700/60 font-semibold"
                          >
                            📦 Stock Report
                          </button>
                          <button
                            onClick={() => handleTgBotCommand('/lowstock')}
                            className="bg-[#24303F] hover:bg-[#2e3e52] text-white text-[10px] py-1.5 rounded-lg border border-gray-700/60 font-semibold"
                          >
                            ⚠️ Check Warnings
                          </button>
                          <button
                            onClick={() => handleTgBotCommand('/reports')}
                            className="bg-[#24303F] hover:bg-[#2e3e52] text-white text-[10px] py-1.5 rounded-lg border border-gray-700/60 font-semibold"
                          >
                            📈 Sales Reports
                          </button>
                          <button
                            onClick={() => handleTgBotCommand('/addsale_sim')}
                            className="bg-[#24303F] hover:bg-[#2e3e52] text-white text-[10px] py-1.5 rounded-lg border border-gray-700/60 font-semibold"
                          >
                            🤖 Simulate Trade
                          </button>
                        </div>
                      </div>

                      {/* Chat Input */}
                      <form onSubmit={handleSendBotMsg} className="bg-[#17212B] p-3 flex items-center gap-2 border-t border-gray-800">
                        <input
                          type="text"
                          placeholder="Type bot command here..."
                          value={botInput}
                          onChange={(e) => setBotInput(e.target.value)}
                          className="flex-1 bg-[#24303F] border border-gray-700 rounded-full px-3.5 py-1.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-sky-500 placeholder-gray-500"
                        />
                        <button
                          type="submit"
                          className="p-2 rounded-full bg-sky-500 text-white hover:bg-sky-600 transition-colors"
                        >
                          <Send className="h-3.5 w-3.5" />
                        </button>
                      </form>
                    </div>
                  </div>

                  {/* Right Column: Connection Control Panel and Logs */}
                  <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                    <div className={`p-5 rounded-2xl border ${theme === 'dark' ? 'bg-[#111827] border-gray-800' : 'bg-white border-gray-200'}`}>
                      <h3 className="font-bold text-base flex items-center gap-2">
                        <Cpu className="h-5 w-5 text-sky-400 animate-pulse" />
                        Telegram API Integration Control Panel
                      </h3>
                      <p className="text-xs text-gray-400 mt-1">
                        Configure webhook pipelines, custom token listeners, and access levels for authorized retail workers.
                      </p>

                      <div className="mt-5 space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <span className="text-[10px] font-bold text-gray-500 uppercase block mb-1">Integration Status</span>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-800/30">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                              Connected / Listening
                            </span>
                          </div>
                          <div>
                            <span className="text-[10px] font-bold text-gray-500 uppercase block mb-1">Registered Bot Username</span>
                            <span className="text-xs font-mono text-gray-200 block">@RIMStore_bot</span>
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Authorization Webhook Secret Token</label>
                          <div className="flex gap-2">
                            <input
                              type="password"
                              readOnly
                              value="7244901321:AAE_RimStoreSecretyTokenValue..."
                              className="flex-1 bg-slate-900 border border-gray-800 rounded-lg p-2 text-xs font-mono text-gray-400 focus:outline-none"
                            />
                            <button
                              onClick={() => showToast('New API access credentials generated!', 'info')}
                              className="bg-indigo-900 hover:bg-indigo-800 text-indigo-200 text-xs px-3 rounded-lg border border-indigo-700/60"
                            >
                              Regen Key
                            </button>
                          </div>
                        </div>

                        <div className="p-4 bg-slate-900/50 rounded-xl border border-gray-800 space-y-2">
                          <h4 className="text-xs font-bold text-gray-200 flex items-center gap-2">
                            <Shield className="h-4 w-4 text-emerald-400" />
                            Security Protocol & Role Constraints
                          </h4>
                          <p className="text-[11px] text-gray-400 leading-relaxed">
                            To log sales or run reports, users must be added to the whitelist. The telegram ID matches with database employee profiles to enforce role restrictions automatically.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Simulation Console explanation */}
                    <div className="p-5 bg-gradient-to-tr from-slate-950 to-indigo-950 rounded-2xl border border-indigo-900/30">
                      <h3 className="font-bold text-xs uppercase text-indigo-300 tracking-wider">Simulated Integration Sandbox Instruction</h3>
                      <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                        To test this end-to-end webhook architecture, simply press the <strong>Quick Action Commands</strong> on the simulated mobile viewport or type commands manually. The app engine directly triggers live updates to the store's inventory, displaying system transactions, alerts, and report tables in real-time.
                      </p>
                    </div>
                  </div>

                </div>

              </div>
            )}


            {/* TAB: WEB3 SETTLEMENT HUB & LEDGER */}
            {activeTab === 'web3' && (
              <div className="space-y-6">
                
                {/* Network Metrics row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-5 bg-[#111827] border border-gray-800 rounded-2xl">
                    <span className="text-[10px] text-gray-500 font-bold uppercase block mb-1">Blockchain Target Network</span>
                    <div className="flex justify-between items-center">
                      <span className="text-base font-extrabold text-white">{activeNetwork}</span>
                      <span className="text-xs text-indigo-400 underline cursor-pointer" onClick={() => switchNetwork(activeNetwork === 'Ethereum' ? 'Polygon Pos' : 'Ethereum')}>
                        Switch Node
                      </span>
                    </div>
                  </div>

                  <div className="p-5 bg-[#111827] border border-gray-800 rounded-2xl">
                    <span className="text-[10px] text-gray-500 font-bold uppercase block mb-1">Smart Contract Address</span>
                    <span className="text-xs font-mono text-indigo-400 break-all select-all hover:underline cursor-pointer">
                      0x9F3C641a916D03E53415D37aA96045E12Fd192C
                    </span>
                  </div>

                  <div className="p-5 bg-[#111827] border border-gray-800 rounded-2xl">
                    <span className="text-[10px] text-gray-500 font-bold uppercase block mb-1">On-chain Ledger Health</span>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                      <span className="text-xs text-emerald-400 font-bold">100% block health (Synchronized)</span>
                    </div>
                  </div>
                </div>

                {/* Simulated Explorer */}
                <div className={`p-5 rounded-2xl border ${theme === 'dark' ? 'bg-[#111827] border-gray-800' : 'bg-white border-gray-200'}`}>
                  <h3 className="font-bold text-base mb-2">Smart Contract Payment Registry</h3>
                  <p className="text-xs text-gray-400 mb-4">
                    Below are transaction receipts processed on the RIM Store decentralised gateway. All payments correspond directly to verified items, quantities, and client wallets.
                  </p>

                  <div className="space-y-3">
                    {txHistory.map((tx, index) => (
                      <div key={index} className="p-4 bg-slate-900/50 rounded-xl border border-gray-800/80 flex flex-col md:flex-row justify-between items-stretch md:items-center gap-3">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded bg-indigo-950/80 flex items-center justify-center font-mono text-xs text-indigo-400 font-bold">
                            #{index + 1}
                          </div>
                          <div>
                            <span className="text-[10px] text-gray-500 block">Transaction Hash</span>
                            <span className="text-xs font-mono text-white select-all">{tx.hash}</span>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-xs">
                          <div>
                            <span className="text-[10px] text-gray-500 block">Method Invoked</span>
                            <span className="font-semibold text-indigo-400">{tx.method}</span>
                          </div>
                          <div>
                            <span className="text-[10px] text-gray-500 block">Settled Amount</span>
                            <span className="font-bold text-emerald-400 font-mono">{tx.value}</span>
                          </div>
                          <div>
                            <span className="text-[10px] text-gray-500 block">Block Height</span>
                            <span className="font-mono text-gray-300">{tx.block}</span>
                          </div>
                        </div>

                        <div>
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-950/40 px-2.5 py-0.5 rounded border border-emerald-900/30">
                            Confirmed
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}


            {/* TAB: DIRECTORIES (CUSTOMERS & SUPPLIERS) */}
            {activeTab === 'contacts' && (
              <div className="space-y-6">
                
                {/* Two Subtables: Customers & Suppliers */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  
                  {/* Customer Whitelist Profile */}
                  <div className={`p-5 rounded-2xl border ${theme === 'dark' ? 'bg-[#111827] border-gray-800' : 'bg-white border-gray-200'}`}>
                    <div className="flex justify-between items-center mb-4">
                      <div>
                        <h3 className="font-bold text-base">Authorized Web3 Customers Whitelist</h3>
                        <p className="text-xs text-gray-400">Manage addresses approved for instant contract checkouts</p>
                      </div>
                      <button
                        onClick={() => {
                          const name = prompt('Enter Customer Full Name:');
                          const email = prompt('Enter Customer Email:');
                          const wallet = prompt('Enter Customer Ethereum Wallet Address:');
                          if (name && email && wallet) {
                            const newC = {
                              id: `CUST-${Math.floor(100 + Math.random() * 900)}`,
                              name, email, wallet, totalOrders: 0, totalSpent: 0
                            };
                            setCustomers(prev => [...prev, newC]);
                            showToast('Customer profile added!', 'success');
                            logActivity('Registered Customer', name);
                          }
                        }}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs px-3 py-1.5 rounded-lg font-semibold"
                      >
                        + Add Whitelist
                      </button>
                    </div>

                    <div className="space-y-3">
                      {customers.map(c => (
                        <div key={c.id} className="p-3 bg-slate-900/50 rounded-xl border border-gray-850 flex justify-between items-center">
                          <div>
                            <h4 className="text-xs font-bold text-gray-200">{c.name}</h4>
                            <span className="text-[10px] text-gray-400 block">{c.email}</span>
                            <span className="text-[9px] font-mono text-indigo-400 block">{c.wallet}</span>
                          </div>
                          <div className="text-right">
                            <span className="text-[10px] text-gray-500 block">Orders/Spent</span>
                            <span className="text-xs font-bold text-emerald-400 block">{c.totalOrders} / ${c.totalSpent.toLocaleString()}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Supplier Whitelist Profile */}
                  <div className={`p-5 rounded-2xl border ${theme === 'dark' ? 'bg-[#111827] border-gray-800' : 'bg-white border-gray-200'}`}>
                    <div className="flex justify-between items-center mb-4">
                      <div>
                        <h3 className="font-bold text-base">Registered Global Suppliers</h3>
                        <p className="text-xs text-gray-400">Direct links for manufacturing/distributing partners</p>
                      </div>
                      <button
                        onClick={() => {
                          const name = prompt('Enter Supplier Corp Name:');
                          const contact = prompt('Contact Representative:');
                          const email = prompt('Supplier Email:');
                          if (name && contact && email) {
                            const newS = {
                              id: `SUPP-${Math.floor(100 + Math.random() * 900)}`,
                              name, contact, email, productsSupplied: 0, phone: 'N/A'
                            };
                            setSuppliers(prev => [...prev, newS]);
                            showToast('Supplier profile created!', 'success');
                            logActivity('Registered Supplier', name);
                          }
                        }}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs px-3 py-1.5 rounded-lg font-semibold"
                      >
                        + Add Supplier
                      </button>
                    </div>

                    <div className="space-y-3">
                      {suppliers.map(s => (
                        <div key={s.id} className="p-3 bg-slate-900/50 rounded-xl border border-gray-850 flex justify-between items-center">
                          <div>
                            <h4 className="text-xs font-bold text-gray-200">{s.name}</h4>
                            <span className="text-[10px] text-gray-400 block">Contact: {s.contact} | {s.email}</span>
                          </div>
                          <div className="text-right">
                            <span className="text-[10px] text-gray-500 block">Catalogues Supplied</span>
                            <span className="text-xs font-bold text-indigo-400 block">{s.productsSupplied} items</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            )}


            {/* TAB: AUDIT LOGS & SYSTEM SECURITY */}
            {activeTab === 'logs' && (
              <div className="space-y-6">
                
                <div className={`p-5 rounded-2xl border ${theme === 'dark' ? 'bg-[#111827] border-gray-800' : 'bg-white border-gray-200'}`}>
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <h3 className="font-bold text-base">System Audit Trail</h3>
                      <p className="text-xs text-gray-400">Secured audit trail of all manual and programatic actions</p>
                    </div>
                    <button
                      onClick={() => {
                        setAuditLogs([]);
                        showToast('Audit trail cleared locally', 'info');
                      }}
                      className="text-xs text-rose-400 hover:underline"
                    >
                      Clear Logs
                    </button>
                  </div>

                  <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2">
                    {auditLogs.map((log) => (
                      <div key={log.id} className="p-3 bg-slate-900/40 border border-gray-850 rounded-xl flex justify-between items-center text-xs">
                        <div className="flex items-center gap-3">
                          <span className="text-indigo-400 font-mono font-bold">[{log.id}]</span>
                          <div>
                            <span className="font-semibold text-gray-200 block">
                              {log.action} <span className="text-indigo-400">&rarr;</span> {log.target}
                            </span>
                            <span className="text-[10px] text-gray-500 block">Triggered by: {log.user}</span>
                          </div>
                        </div>
                        <span className="text-[10px] text-gray-400 font-mono">{log.date}</span>
                      </div>
                    ))}
                    {auditLogs.length === 0 && (
                      <div className="py-12 text-center text-gray-500">
                        No activity records found.
                      </div>
                    )}
                  </div>
                </div>

              </div>
            )}

          </div>
        </main>

      </div>


      {/* MODAL: ADD / EDIT PRODUCT FORM */}
      {showProductModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-[#111827] border border-gray-800 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl animate-scale-in">
            <div className="p-5 border-b border-gray-800 flex justify-between items-center bg-gray-900/60">
              <h3 className="font-bold text-base text-white">
                {editingProduct ? 'Edit Product Details' : 'Register New Inventory Product'}
              </h3>
              <button
                onClick={() => {
                  setShowProductModal(false);
                  setEditingProduct(null);
                }}
                className="text-gray-400 hover:text-gray-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleAddProduct} className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Product Title *</label>
                  <input
                    type="text"
                    value={prodForm.name}
                    onChange={(e) => setProdForm({ ...prodForm, name: e.target.value })}
                    placeholder="e.g. Ledger Nano S"
                    className="w-full bg-slate-900 border border-gray-800 rounded-lg p-2.5 text-xs text-white focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Category</label>
                  <select
                    value={prodForm.category}
                    onChange={(e) => setProdForm({ ...prodForm, category: e.target.value })}
                    className="w-full bg-slate-900 border border-gray-800 rounded-lg p-2.5 text-xs text-white focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                  >
                    <option value="Electronics">Electronics</option>
                    <option value="Web3 Hardware">Web3 Hardware</option>
                    <option value="Apparel">Apparel</option>
                    <option value="Sneakers">Sneakers</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-1">SKU identifier *</label>
                  <input
                    type="text"
                    value={prodForm.sku}
                    onChange={(e) => setProdForm({ ...prodForm, sku: e.target.value })}
                    placeholder="RIM-LDG-002"
                    className="w-full bg-slate-900 border border-gray-800 rounded-lg p-2.5 text-xs text-white focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Base Price (USD) *</label>
                  <input
                    type="number"
                    min="1"
                    step="0.01"
                    value={prodForm.price}
                    onChange={(e) => setProdForm({ ...prodForm, price: e.target.value })}
                    placeholder="199.00"
                    className="w-full bg-slate-900 border border-gray-800 rounded-lg p-2.5 text-xs text-white focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Total Stock *</label>
                  <input
                    type="number"
                    min="0"
                    value={prodForm.stock}
                    onChange={(e) => setProdForm({ ...prodForm, stock: e.target.value })}
                    placeholder="50"
                    className="w-full bg-slate-900 border border-gray-800 rounded-lg p-2.5 text-xs text-white focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Min Threshold (Safety)</label>
                  <input
                    type="number"
                    min="1"
                    value={prodForm.minStock}
                    onChange={(e) => setProdForm({ ...prodForm, minStock: e.target.value })}
                    placeholder="10"
                    className="w-full bg-slate-900 border border-gray-800 rounded-lg p-2.5 text-xs text-white focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Image URL (Optional)</label>
                  <input
                    type="text"
                    value={prodForm.image}
                    onChange={(e) => setProdForm({ ...prodForm, image: e.target.value })}
                    placeholder="https://images.unsplash.com/photo-..."
                    className="w-full bg-slate-900 border border-gray-800 rounded-lg p-2.5 text-xs text-white focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex gap-2 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowProductModal(false);
                    setEditingProduct(null);
                  }}
                  className="w-1/2 py-2.5 bg-gray-800 hover:bg-gray-700 rounded-xl text-xs font-bold text-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 bg-indigo-600 hover:bg-indigo-700 rounded-xl text-xs font-bold text-white transition-all shadow-lg"
                >
                  {editingProduct ? 'Save Updates' : 'Confirm & Register'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}


      {/* MODAL: SIMULATED SKU BARCODE / QR SCANNER CAMERA SCREEN */}
      {showBarcodeScanner && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="bg-[#111827] border border-gray-800 rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl relative">
            <div className="p-4 border-b border-gray-800 flex justify-between items-center bg-gray-900/60">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Scanning active...</span>
              <button onClick={() => setShowBarcodeScanner(false)} className="text-gray-400 hover:text-gray-200">
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Simulated Live Lens Overlay */}
            <div className="p-8 flex flex-col items-center justify-center space-y-6 relative bg-gradient-to-tr from-slate-950 via-gray-900 to-indigo-950">
              
              {/* Green scanner line animation */}
              <div className="relative w-48 h-48 border-2 border-indigo-500/40 rounded-3xl flex items-center justify-center overflow-hidden">
                <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-emerald-400"></div>
                <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-emerald-400"></div>
                <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-emerald-400"></div>
                <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-emerald-400"></div>
                
                {/* Simulated scanner beam */}
                <div className="w-full h-1 bg-emerald-400/80 absolute animate-bounce shadow-[0_0_15px_#10b981]"></div>
                
                <QrCode className="h-20 w-20 text-indigo-400 opacity-65" />
              </div>

              <div className="text-center">
                <p className="text-xs text-gray-400">Select simulated item barcode scanned:</p>
                
                <div className="mt-4 flex flex-col gap-2">
                  <button
                    onClick={() => handleSimulateScan('RIM-SOL-002')}
                    className="bg-indigo-900/40 hover:bg-indigo-900 border border-indigo-700/60 text-indigo-200 text-[11px] py-1.5 px-4 rounded-xl transition-all"
                  >
                    Scan Solana Saga Phone SKU
                  </button>
                  <button
                    onClick={() => handleSimulateScan('RIM-APT-JKT')}
                    className="bg-indigo-900/40 hover:bg-indigo-900 border border-indigo-700/60 text-indigo-200 text-[11px] py-1.5 px-4 rounded-xl transition-all"
                  >
                    Scan Aptos Explorer Jacket SKU
                  </button>
                  <button
                    onClick={() => handleSimulateScan('RIM-NEW-ITEM')}
                    className="bg-emerald-950/40 hover:bg-emerald-900 border border-emerald-800 text-emerald-300 text-[11px] py-1.5 px-4 rounded-xl transition-all"
                  >
                    Scan Unregistered SKU (New Item)
                  </button>
                </div>
              </div>
            </div>

            <div className="p-4 bg-gray-900/40 text-center text-[10px] text-gray-500">
              ⚡ Webhook scanner links automatically inside ERP core
            </div>
          </div>
        </div>
      )}

    </div>
  );
}