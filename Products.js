// مفتاح التخزين
const LS_KEYS = { PRODUCTS: "em_products_v1" };

// جلب المنتجات من LocalStorage عند تحميل الصفحة
let PRODUCTS = JSON.parse(localStorage.getItem(LS_KEYS.PRODUCTS) || "[]");

// دالة لحفظ المنتجات في LocalStorage
function saveProducts() {
  localStorage.setItem(LS_KEYS.PRODUCTS, JSON.stringify(PRODUCTS));
}

// دالة لإضافة منتج جديد
function addProduct(name, desc, price, oldPrice, quantity, images = []) {
  PRODUCTS.push({
    id: Date.now(),
    name,
    desc,
    price,
    oldPrice,
    quantity,
    images
  });
  saveProducts();
}

// دالة لحذف منتج بالـ id
function deleteProduct(id) {
  PRODUCTS = PRODUCTS.filter(p => p.id !== id);
  saveProducts();
}

// دالة لتعديل منتج
function editProduct(id, updatedData) {
  const index = PRODUCTS.findIndex(p => p.id === id);
  if(index !== -1){
    PRODUCTS[index] = { ...PRODUCTS[index], ...updatedData };
    saveProducts();
  }
}

// دالة لعرض كل المنتجات
function getProducts() {
  return PRODUCTS;
}

// مثال على الاستخدام
// addProduct("هاتف", "وصف الهاتف", 2000, 2500, 10, ["img1.jpg", "img2.jpg"]);
// deleteProduct(1234567890);
// editProduct(1234567890, { price: 2200, quantity: 8 });

// بعد أي عملية تعديل، يمكن استدعاء getProducts() للحصول على آخر قائمة
console.log(getProducts());