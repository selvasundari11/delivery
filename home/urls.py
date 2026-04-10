from django.urls import path
from . import views

urlpatterns = [
    path('', views.home, name='home'),
     path('categories/', views.categories, name='categories'),
      path('blog/', views.blog, name='blog'), 
      path('contact/', views.contact_view, name='contact'),
      path('about/', views.about_view, name='about'),
       path('cart/', views.cart_view, name='cart'),
       path('checkout/', views.checkout_view, name='checkout'),
        path('payment/', views.payment_view, name='payment'),   
        path('wishlist/', views.wishlist_view, name='wishlist'),
        path('account-management/', views.account_view, name='account_mgmt'),
        path('account/password-manager/', views.password_manager_view, name='password_manager'),
        path('my-order/', views.order_detail, name='my_order'),
        path('invoice/', views.invoice_view, name='invoice_page'),
        path('logout-confirm/', views.logout_confirmation, name='logout_confirm'),
    path('logout-action/', views.logout_view, name='logout_action'),
    path('products/', views.products, name='products'),
  path('submit-query/', views.query_view, name='query_page'),
 path('product-detail/', views.product_detail_static, name='product_detail_static'),
]