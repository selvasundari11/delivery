from django.shortcuts import render, redirect
from django.contrib.auth import logout

products = [
    {"name": "Gift Combo", "category": "Gift Combo"},
    {"name": "Fruits & Vegetables", "category": "Fruits & Vegetables"},
    {"name": "Dairy & Breakfast", "category": "Dairy & Breakfast"},
    {"name": "Electronics & Accessories", "category": "Electronics & Accessories"},
]

def home(request):
    query = request.GET.get('q', '').strip().lower()
    filtered_products = products

    if query:
        filtered_products = [
            item for item in products
            if query in item['name'].lower() or query in item['category'].lower()
        ]

    context = {
        'products': filtered_products,
        'query': query,
        'no_results': query and len(filtered_products) == 0
    }
    return render(request, 'home/index.html', context)
def categories(request):
    return render(request, 'home/categories.html')
def blog(request):
    return render(request, 'home/blog.html') 
def contact_view(request):
    return render(request, 'home/contact.html')
def about_view(request):
    return render(request, 'home/about.html')
def checkout_view(request):
     return render(request, 'home/checkout.html')
def payment_view(request):
    return render(request, 'home/payment.html')
def wishlist_view(request):
   
    return render(request, 'home/wishlist.html')
def account_view(request):
    return render(request, 'home/account_mgmt.html')
def password_manager_view(request):
    return render(request, 'home/password_manager.html')
def invoice_view(request):
    return render(request, 'home/invoice.html')
def cart_view(request):
    # You can later pull these from a database or session
    cart_items = [
        {"name": "Ashirvaad Attas", "price": 29, "img": "inkpen.jpg"},
        {"name": "Fresh Bananana", "price": 29, "img": "fruits-vegetables.jpg"},
        {"name": "Cabbage", "price": 29, "img": "gift-combo.jpg"},
    ]
    return render(request, 'home/cart.html', {'cart_items': cart_items})

   
  

def order_detail(request):
    # In a real app, you'd fetch this from the database using an ID
    context = {
        'order_id': '#SJKD456FH',
        'payment_method': 'G-PAY',
        'transaction_id': 'TF59DHJK',
        'est_delivery': '28 June 2025',
        'items': [
            {'name': 'Ashirvaad Attas', 'date': '22 July 2025', 'price': 29, 'img': 'inkpen.jpg'},
            {'name': 'Fresh Bananana', 'date': '22 July 2025', 'price': 29, 'img': 'fruits-vegetables.jpg'},
            {'name': 'Cabbage', 'date': '22 July 2025', 'price': 29, 'img': 'gift-combo.jpg'},
        ],
        'shipping': '00.0',
        'taxes': '10.0',
        'total': '97'
    }
    return render(request, 'home/order_detail.html', context)

def logout_confirmation(request):
 return render(request, 'home/logout_confirm.html')

def logout_view(request):
    logout(request)
    return redirect('home') 

def products(request):
    products = [
        {'name': 'INK BLUE PEN', 'img': 'images/inkpen.jpg', 'price': 29},
        {'name': 'Fruits & Vegetables', 'img': 'images/veggies.jpg', 'price': 29},
        {'name': 'Carrot', 'img': 'images/carrot.jpg', 'price': 29},
        {'name': 'Fortune Biscuit', 'img': 'images/biscuit.jpg', 'price': 29},
        {'name': 'Green Grapes', 'img': 'images/grapes.jpg', 'price': 29},
        {'name': 'Dairy Products', 'img': 'images/dairy.jpg', 'price': 29},
        {'name': 'Sanitizer', 'img': 'images/sanitizer.jpg', 'price': 29},
        {'name': 'John Singer', 'img': 'images/singer.jpg', 'price': 29},
        {'name': 'Headphones', 'img': 'images/headphones.jpg', 'price': 29},
    ]
    return render(request, 'home/products.html', {'products': products})



from django.contrib import messages
from .models import UserQuery

def query_view(request):
    if request.method == "POST":
        first_name = request.POST.get('first_name')
        last_name = request.POST.get('last_name')
        phone = request.POST.get('phone')
        email = request.POST.get('email')
        subject = request.POST.get('subject')
        message = request.POST.get('message')

        UserQuery.objects.create(
            first_name=first_name,
            last_name=last_name,
            phone=phone,
            email=email,
            subject=subject,
            message=message
        )
        messages.success(request, "Your query has been submitted!")
        return redirect('query_page')

    return render(request, 'home/query.html') # Points to query.html

def product_detail_static(request):
    return render(request, 'home/product_detail.html')