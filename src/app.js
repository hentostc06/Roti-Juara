document.addEventListener('alpine:init', () => {
    Alpine.data('products', () => ({
        items: [
            { id: 1, name: 'Brownies Lumer Premium', price: 30000, img: '1.jpg', description: 'Brownies premium dengan coklat belgia asli yang lumer di mulut, tekstur lembut dan rasa yang kaya. Dibuat dengan bahan-bahan pilihan tanpa pengawet.' },
            { id: 2, name: 'Bolu Pandan Spesial', price: 32000, img: '2.jpg', description: 'Bolu pandan alami dengan aroma wangi yang khas dan warna hijau alami dari daun pandan asli. Tekstur lembut dan moist.' },
            { id: 3, name: 'Cup Cake Ceria', price: 25000, img: '3.jpg', description: 'Cup cake lembut dengan frosting aneka rasa yang cocok untuk segala acara. Tampilan menarik dan rasa yang lezat.' },
            { id: 4, name: 'Croisant Klasik', price: 28000, img: '4.jpg', description: 'Croisant dengan lapisan yang renyah di luar namun lembut di dalam. Dibuat dengan mentega premium untuk rasa yang autentik.' },
            { id: 5, name: 'Kue Sus Vanila', price: 22000, img: '5.jpg', description: 'Kue sus klasik dengan isian vla vanila yang melimpah dan tidak terlalu manis. Cocok sebagai teman minum teh.' },
        ],
    }));

    Alpine.store('cart', {
        items: [],
        total: 0,
        quantity: 0,

        add(newItem) {
            // Cek apakah item sudah ada di keranjang
            const cartItem = this.items.find((item) => item.id === newItem.id);
            
            //jika belum ada / cart masih kosong
            if (!cartItem) {
                this.items.push({...newItem, quantity: 1, total: newItem.price});
                this.quantity++;
                this.total += newItem.price;
            } else {
                this.items = this.items.map(item => {
                    if (item.id === newItem.id) {
                        // Jika item sudah ada, tambahkan kuantitas dan total
                        item.quantity++;
                        item.total = item.price * item.quantity;
                        this.quantity++;
                        this.total += item.price;
                    }
                    return item;
                });
            }
    
        },
        remove(id) {
            //ambil item yang mau di remove berdasarkan id
            const cartItem = this.items.find(item => item.id === id);

            //jika item ditemukan
            if (!cartItem) return;

            //jika item lebih dari 1
            if (cartItem.quantity > 1) {
                this.items = this.items.map(item => {
                    if (item.id !== id) {
                        return item;
                    } else {
                        item.quantity--;
                        item.total = item.price * item.quantity;
                        this.quantity--;
                        this.total -= item.price;
                        return item;
                    }
                });
            } else {
                // jika hanya satu, hapus dari keranjang
                this.items = this.items.filter(item => item.id !== id);
                this.quantity--;
                this.total -= cartItem.price;
            }
        }

    });
});

// Form Validation 
const checkoutButton = document.querySelector('.checkout-button');
checkoutButton.disabled = true;

const form = document.querySelector('#checkoutForm');

form.addEventListener('keyup', function() {

    for (let i = 0; i < form.elements.length; i++) {
        if (form.elements[i].value.length !==0) {
            checkoutButton.classList.remove('disabled');
            checkoutButton.classList.add('disabled');

        } else {
            return false;
        }
    }
    checkoutButton.disabled = false;
    checkoutButton.classList.remove('disabled');
});
//kirim data ketika tombol chechout di klik
checkoutButton.addEventListener('click', async function(e) {
    e.preventDefault();
    const formData = new FormData(form);
    const data = new URLSearchParams(formData);
    const objData = Object.fromEntries(data);
    console.log(objData);
    // const message = formatMessage(objData);
    
    //minta transaksi  token menggunakan ajax / fetch
    try {
        const response = await fetch('php/placeOrder.php', {
            method: 'POST',
            body: data,
        });
        const token = await response.text();
        // console.log(token);
        window.snap.pay(token);
        
    } catch (err) { 
        console.log(err.message);
    }


});

//format pesan 
const formatMessage = (obj) => {
    return `Data Customer
Nama: ${obj.nama}
Email : ${obj.email}
No HP: ${obj.phone}

Data Pesanan:
${JSON.parse(obj.items).map((item) => `${item.name} (${item.quantity} x ${rupiah(item.total)}) \n`)}
TOTAL: ${rupiah(obj.total)}
Terima kasih.` ;
};


// Konversi ke rupiah
function rupiah(number) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
    }).format(number);
}
