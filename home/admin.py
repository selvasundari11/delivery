from django.contrib import admin
from .models import UserQuery

@admin.register(UserQuery)
class UserQueryAdmin(admin.ModelAdmin):
    # This displays these columns in the admin list view
    list_display = ('first_name', 'last_name', 'email', 'subject', 'created_at')
    
    # This adds a search bar to find queries by name or email
    search_fields = ('first_name', 'last_name', 'email', 'subject')
    
    # This adds a filter sidebar to sort by date
    list_filter = ('created_at',)
    
    # This makes the "created_at" field read-only inside the detail view
    readonly_fields = ('created_at',)