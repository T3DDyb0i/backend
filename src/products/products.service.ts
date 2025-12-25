import { Injectable, NotFoundException } from '@nestjs/common';

export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

@Injectable()
export class ProductsService {
  //  1. ข้อมูลสินค้าชุดใหญ่
  private products: Product[] = [
    { id: 1, name: "Gaming PC Set - Ultimate", price: 159000, description: "CPU: i9-14900K | RTX 4090 | 64GB DDR5", category: "คอมเซ็ต", image: "https://m.media-amazon.com/images/I/81oW8LT5LfL.jpg" },
    { id: 2, name: "Workstation PC - Pro", price: 215000, description: "Ryzen 9 7950X | RTX 5090 | 128GB ECC", category: "คอมเซ็ต", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHEDolHy5OlyrTeU2E1BrWWCwZRnaXUhT-fQ&s" },
    { id: 3, name: "Budget Gaming PC", price: 34900, description: "i5-13400 | RTX 3060 TI | 16GB DDR4", category: "คอมเซ็ต", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJ1bXw1UHdyIyoyQwK7hrBQcHFnheWZXBSxnCfLsgddDPFlegjh35a7HUv-XKt_VAMZHk&usqp=CAU" },
    { id: 4, name: "Streamer PC", price: 68500, description: "Ryzen 7 7700X | RTX 4070 | 32GB DDR5", category: "คอมเซ็ต", image: "https://microless.com/cdn/products/6fe6880843c8186dc7e65291f7022068-hi.jpg" },
    { id: 5, name: "Office PC", price: 15900, description: "i3-12100 | Integrated | 8GB RAM", category: "คอมเซ็ต", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcfhaQTTBIoJRqCYL5Rzj53sZVAXLi9qkKaA&s" },
    { id: 6, name: "Mid-Range Gaming", price: 47500, description: "Ryzen 5 7600 | RX 7800 XT | 32GB DDR5", category: "คอมเซ็ต", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_AhIIpZ0N7txC4DzChFch6aPebl1NsKQwOQ&s" },
    { id: 7, name: "Creator High-End", price: 125000, description: "i9-13900K | RTX 4080 | 64GB DDR5", category: "คอมเซ็ต", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCY4uF9eUJNsZfaCff7IzQq6AyAO3ROZWSbg&s" },
    { id: 8, name: "Mini ITX Gaming", price: 89900, description: "Ryzen 7 7800X3D | RTX 4070 Ti | 32GB", category: "คอมเซ็ต", image: "https://notebookspec.com/web/wp-content/uploads/2023/10/u6NaURni8YjDtanwT32Qy4-970-80-780x439.jpg" },
    { id: 9, name: "Snow White Theme", price: 55900, description: "i5-14500 | RTX 4060 Ti White | 32GB", category: "คอมเซ็ต", image: "https://static.computeandmore.com/large_images/415952be-770b-4e22-91ba-891d8412c272.jpg" },
    { id: 10, name: "Economy Gamer", price: 23500, description: "Ryzen 5 5600 | RX 6600 | 16GB RAM", category: "คอมเซ็ต", image: "https://preview.redd.it/found-a-pc-on-pile-of-e-waste-v0-o0hmnc8lhpsf1.jpg?width=640&crop=smart&auto=webp&s=b9fd8e06d28236620d2f1d1af45d7463c164fdd6" },
    { id: 11, name: "Intel Core i9-14900K", price: 22900, description: "LGA1700, 24C/32T, 6.0GHz", category: "ซีพียู", image: "https://media-cdn.bnn.in.th/343740/intel-core-i9-14900k-content-1.jpg" },
    { id: 12, name: "AMD Ryzen 7 7800X3D", price: 14500, description: "AM5, 8C/16T, 3D V-Cache Gaming King", category: "ซีพียู", image: "https://ihcupload.s3.ap-southeast-1.amazonaws.com/img/product/products63031_800.jpg" },
    { id: 13, name: "ASUS ROG MAXIMUS Z790 HERO", price: 24900, description: "LGA1700, DDR5, PCIe 5.0, WiFi 6E", category: "เมนบอร์ด", image: "https://notebookspec.com/storage/pc-mb/1817-1.png" },
    { id: 14, name: "MSI MAG B650 TOMAHAWK WIFI", price: 7990, description: "AM5, DDR5, ATX Size", category: "เมนบอร์ด", image: "https://www.uboncomputer.co.th/pub/media/catalog/product/cache/566bac40c34e1b79304197de40a22c99/t/h/th-11134207-23020-fc380bzx7hnv4b_1.jpg" },
    { id: 15, name: "NVIDIA RTX 4090 Founder Edition", price: 72500, description: "24GB GDDR6X Ultimate Gaming", category: "การ์ดจอ", image: "https://www.nvidia.com/content/dam/en-zz/Solutions/geforce/ada/rtx-4090/geforce-ada-4090-web-og-1200x630.jpg" },
    { id: 16, name: "GIGABYTE RTX 4060 Ti Eagle", price: 14200, description: "8GB GDDR6 3 Fans", category: "การ์ดจอ", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKXzegRf2OqyPy8d2T2lxzp-3G9suh8f5LBw&s" },
    { id: 17, name: "G.SKILL Trident Z5 RGB", price: 5900, description: "32GB (16x2) DDR5 6000MHz Silver", category: "แรม", image: "https://down-th.img.susercontent.com/file/th-11134207-7r98u-lza2xl1r86f568@resize_w900_nl.webp" },
    { id: 18, name: "Corsair Vengeance LPX", price: 1890, description: "16GB (8x2) DDR4 3200MHz Black", category: "แรม", image: "https://www.overclockzone.com/_admin/covercontent/1276-1564233008.png" },
    { id: 19, name: "Samsung 990 PRO SSD", price: 3590, description: "1TB M.2 NVMe PCIe 4.0 Read 7450MB/s", category: "ฮาร์ดไดร์ฟ", image: "https://m.media-amazon.com/images/I/81xpKuwUK2L._AC_SL1500_.jpg" },
    { id: 20, name: "WD Blue HDD", price: 1290, description: "2TB SATA3 7200RPM 3.5 inch", category: "ฮาร์ดไดร์ฟ", image: "https://e-express.co.th/wp-content/uploads/2023/08/p1-16-300x300.webp" },
    { id: 21, name: "Corsair RM1000e", price: 5790, description: "1000W 80+ Gold Fully Modular ATX 3.0", category: "พาวเวอร์ซัพพลาย", image: "https://ihcupload.s3.ap-southeast-1.amazonaws.com/img/product/products134404_800.jpg" },
    { id: 22, name: "ThermalTake TR2", price: 1590, description: "650W 80+ White Certified", category: "พาวเวอร์ซัพพลาย", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIQkZ1hXhyzMJjoflrEl_Bm4tnWIqzuKWf1A&s" },
    { id: 23, name: "NZXT Kraken Elite 360 RGB", price: 10900, description: "AIO Liquid Cooler with LCD Display", category: "ชุดระบายความร้อน", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ74SxqjLiXHmBtuvQ7ZWF2OvADjnQTw9t-Yw&s" },
    { id: 24, name: "Noctua NH-D15", price: 3800, description: "Premium Air Cooler Dual Tower", category: "ชุดระบายความร้อน", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQhczY2a6UxSkZQMPNlS6hWo952db3kYTIFA&s" },
    { id: 25, name: "ASUS TUF Gaming A15", price: 32900, description: "Ryzen 7 7735HS | RTX 4050 | 144Hz", category: "โน๊ตบุ๊ค", image: "https://dlcdnwebimgs.asus.com/gain/7909b0a1-1457-4953-a9e7-41b2be78affa/" },
    { id: 26, name: "MacBook Air M2", price: 39900, description: "Apple M2 Chip, 13.6 inch, Midnight", category: "โน๊ตบุ๊ค", image: "https://smartsolutioncomputer.com/upload-img/MacBook_Air_M2_Midnight_1.webp" },
    { id: 27, name: "LG UltraGear 27GR95QE", price: 34900, description: "27 inch OLED 240Hz 0.03ms", category: "จอมอนิเตอร์", image: "https://static.computeandmore.com/large_images/93634fc5-3002-4562-92e4-7bb7ddc885ab.png" },
    { id: 28, name: "AOC 24G2SP", price: 4590, description: "24 inch IPS 165Hz Budget King", category: "จอมอนิเตอร์", image: "https://mmd-aoc2.oss-cn-hongkong.aliyuncs.com/Products/Monitors/G%20Line/G2/24G2SP/24G2SP_F.png" },
    { id: 29, name: "Keychron Q1 Pro", price: 7590, description: "Wireless Mechanical Custom Keyboard 75%", category: "คีย์บอร์ด", image: "https://mercular.s3.ap-southeast-1.amazonaws.com/images/products/2023/05/Product/keychron-q1-pro-wireless-mechanical-keyboard-en-th-shell-white-brown-front-view.jpg" },
    { id: 30, name: "Logitech G Pro X TKL", price: 5290, description: "Lightspeed Wireless Gaming Keyboard", category: "คีย์บอร์ด", image: "https://mercular.s3.ap-southeast-1.amazonaws.com/images/products/2023/09/Product/logitech-g-pro-x-tkl-wireless-mechanical-gaming-keyboard-en-th-black-top-view.jpg" },
    { id: 31, name: "Logitech G Pro X Superlight 2", price: 4990, description: "Lightweight 60g, HERO 2 Sensor", category: "เมาส์", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmyv7KKSZv8N248_QkzkTiLRqJ2qwhsUMN9Q&s" },
    { id: 32, name: "Razer DeathAdder V3 Pro", price: 4790, description: "Ergonomic Wireless Gaming Mouse", category: "เมาส์", image: "https://ihcupload.s3.ap-southeast-1.amazonaws.com/img/product/products124184_800.jpg" },
    { id: 33, name: "Elgato Stream Deck MK.2", price: 4990, description: "Studio Controller 15 Keys", category: "อุปกรณ์เสริม", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeOSNgbKIn-YCgRNAsb7jpIoOQ7hLHuSpEWQ&s" },
    { id: 34, name: "Logitech G640 Mousepad", price: 1290, description: "Large Cloth Gaming Mouse Pad", category: "อุปกรณ์เสริม", image: "https://m.media-amazon.com/images/I/71kUTJdudRL.jpg" },
    { id: 35, name: "Lian Li O11 Dynamic EVO", price: 5490, description: "Mid-Tower Dual Chamber Tempered Glass", category: "เคส", image: "https://lian-li.com/wp-content/uploads/2021/12/o11d_evo.png" },
    { id: 36, name: "Montech Air 100 ARGB", price: 1690, description: "Micro-ATX Case with 4 Fans included", category: "เคส", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnT3u6qwCwvs8wbxM5tEpuyS4_EaqihT9zyg&s" },
    { id: 37, name: "บริการประกอบคอมจัดสเปก", price: 500, description: "ค่าแรงประกอบ + จัดสายไฟ + ลงวินโดวส์", category: "จัดสเปกคอม", image: "https://ihcupload.s3.ap-southeast-1.amazonaws.com/img/categories/DIY-1200x630.jpg" },
    { id: 38, name: "Set Promotion: God Gamer", price: 99900, description: "รวมชิ้นส่วนเทพๆ พร้อมส่วนลด 5%", category: "จัดสเปกคอม", image: "https://media.tenor.com/9MlInP80F58AAAAj/cat-tongue-shake-cat-meme.gif" },
  ];

  //  2. ฐานข้อมูลคูปอง
  private coupons = [
    { code: 'SAVE30', type: 'percent', value: 30, category: 'all' },
    { code: 'GPU20',  type: 'percent', value: 20, category: 'การ์ดจอ' },
    { code: 'CPU10',  type: 'percent', value: 10, category: 'ซีพียู' },
    { code: 'LUCKY',  type: 'random',  min: 10, max: 50, category: 'all' }
  ];

  //  3. Database ออเดอร์ (บันทึกข้อมูลจริงจากการสั่งซื้อ)
  private orders: any[] = [];

  constructor() {
    //  สั่งให้เริ่มต้นจาก 0 (ปิด Mock Data)
    // this.generateMockOrders(); 
  }

  // ฟังก์ชันนี้เก็บไว้ใช้ทดสอบในอนาคตได้
  private generateMockOrders() {
    const now = new Date();
    for (let i = 0; i < 100; i++) {
      const pastDate = new Date(now.getTime() - Math.random() * 365 * 24 * 60 * 60 * 1000);
      this.orders.push({
        id: `ORD-MOCK-${i}`,
        total: Math.floor(Math.random() * 50000) + 1000,
        timestamp: pastDate,
        items: [{ category: 'คอมเซ็ต' }] // จำลองหมวดหมู่
      });
    }
  }

  getAllProducts() { return this.products; }

  getProductById(id: number) {
    const found = this.products.find(p => p.id === id);
    if (!found) throw new NotFoundException();
    return found;
  }

  createProduct(name: string, price: number, description: string, category: string, image: string) {
    const newId = this.products.length > 0 ? this.products[this.products.length - 1].id + 1 : 1;
    const finalImage = image || `https://placehold.co/600x400/1e293b/FFF?text=${encodeURIComponent(name)}`;
    const newProduct: Product = { id: newId, name, price, description: description || "ไม่มีรายละเอียด", category: category || "อุปกรณ์อื่นๆ", image: finalImage };
    this.products.push(newProduct);
    return newProduct;
  }

  //  ฟังก์ชัน Checkout ที่บันทึกข้อมูลจริงลง Array orders
  // เมื่อลูกค้ากดปุ่ม Checkout ที่หน้าบ้าน ระบบจะเพิ่มข้อมูลลงที่นี่ และยอดจะขึ้น 1 ทันที
  placeOrder(items: any[], total: number, coupon: string) {
    const newOrder = {
      id: `ORD-${Math.floor(Math.random() * 1000000)}`,
      items,
      total,
      coupon: coupon || 'None',
      timestamp: new Date() // เวลาจริง ณ ตอนที่ซื้อ
    };
    this.orders.push(newOrder);
    return { status: 'success', orderId: newOrder.id, message: 'Transaction Completed' };
  }

  updateProduct(id: number, name: string, price: number, description: string, category: string, image: string) {
    const index = this.products.findIndex(p => p.id === id);
    if (index === -1) throw new NotFoundException();
    this.products[index] = { ...this.products[index], name, price, description, category, image };
    return this.products[index];
  }

  deleteProduct(id: number) {
    const index = this.products.findIndex(p => p.id === id);
    if (index === -1) throw new NotFoundException();
    this.products.splice(index, 1);
  }

  validateCoupon(code: string) {
    const coupon = this.coupons.find(c => c.code.toUpperCase() === code.toUpperCase());
    if (!coupon) throw new NotFoundException('Code Invalid');
    if (coupon.type === 'random') {
        const randomVal = Math.floor(Math.random() * (coupon.max! - coupon.min! + 1)) + coupon.min!;
        return { code: coupon.code, discount: randomVal, category: coupon.category, message: `🎉 LUCKY! ลด ${randomVal}%` };
    }
    return { code: coupon.code, discount: coupon.value, category: coupon.category, message: `✅ ลด ${coupon.value}%` };
  }

  //  ฟังก์ชันดึงสถิติยอดขาย (Real-time)
  getSalesStats() {
    const now = new Date();

    // 1. รายปี
    const yearly: any = {};
    this.orders.forEach(o => {
        const year = new Date(o.timestamp).getFullYear();
        yearly[year] = (yearly[year] || 0) + (o.total || 0);
    });
    const yearlyData = Object.keys(yearly).map(k => ({ name: k, total: yearly[k] }));

    // 2. รายวัน (7 วันล่าสุด)
    const dailyData: any[] = [];
    for (let i = 6; i >= 0; i--) {
        const d = new Date(now);
        d.setDate(now.getDate() - i);
        const dayStr = d.toLocaleDateString('en-US', { weekday: 'short' });
        const total = this.orders
            .filter(o => {
                const od = new Date(o.timestamp);
                return od.getDate() === d.getDate() && od.getMonth() === d.getMonth() && od.getFullYear() === d.getFullYear();
            })
            .reduce((sum, o) => sum + (o.total || 0), 0);
        dailyData.push({ name: dayStr, total });
    }

    // 3. รายชั่วโมง (24 ชม. ของวันนี้)
    const hourlyData = Array.from({ length: 24 }, (_, i) => {
        const hourStr = `${i}:00`;
        const total = this.orders
            .filter(o => {
                const od = new Date(o.timestamp);
                return od.getHours() === i && od.getDate() === now.getDate() && od.getMonth() === now.getMonth();
            })
            .reduce((sum, o) => sum + (o.total || 0), 0);
        return { name: hourStr, total };
    });

    // 4. แยกตามหมวดหมู่ (Pie Chart) - ป้องกันหน้า Dashboard ค้าง
    const catSales: any = {};
    this.orders.forEach(o => {
        const firstItemCategory = (o.items && Array.isArray(o.items) && o.items.length > 0) 
            ? o.items[0].category 
            : 'ทั่วไป';
        catSales[firstItemCategory] = (catSales[firstItemCategory] || 0) + (o.total || 0);
    });
    const categoryData = Object.keys(catSales).map(key => ({
        name: key,
        value: catSales[key]
    }));

    return { 
      yearlyData, 
      dailyData, 
      hourlyData, 
      categoryData,
      totalRevenue: this.orders.reduce((sum, o) => sum + (o.total || 0), 0), 
      totalOrders: this.orders.length //  แสดงจำนวนออเดอร์จริง
    };
  }
}