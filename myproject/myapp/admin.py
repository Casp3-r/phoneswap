from django.contrib import admin
from .models import Seller, ChatRoom, Message, Valuation, UserActivity, UserProfile, SwapCalculation, PopularPhoneTarget

@admin.register(Seller)
class SellerAdmin(admin.ModelAdmin):
    list_display = ("name", "whatsapp", "created_at")
    search_fields = ("name", "whatsapp", "user__username")
    readonly_fields = ("created_at",)

@admin.register(ChatRoom)
class ChatRoomAdmin(admin.ModelAdmin):
    list_display = ("id", "vendor", "customer", "created_at")
    search_fields = ("vendor__username", "customer__username")
    readonly_fields = ("created_at",)

@admin.register(Message)
class MessageAdmin(admin.ModelAdmin):
    list_display = ("id", "chatroom", "sender", "timestamp")
    search_fields = ("sender__username", "text")
    list_filter = ("timestamp",)
    readonly_fields = ("timestamp",)

@admin.register(Valuation)
class ValuationAdmin(admin.ModelAdmin):
    list_display = ("user", "brand", "model", "storage", "final_value", "score", "created_at")
    list_filter = ("brand", "created_at", "score")
    search_fields = ("user__username", "brand", "model", "storage")
    readonly_fields = ("created_at", "ip_address", "user_agent")
    
    # Format currency nicely
    def final_value_display(self, obj):
        return f"₦{obj.final_value:,.2f}"
    final_value_display.short_description = "Final Value"

@admin.register(UserActivity)
class UserActivityAdmin(admin.ModelAdmin):
    list_display = ("user", "activity_type", "created_at", "ip_address")
    list_filter = ("activity_type", "created_at")
    search_fields = ("user__username", "activity_type", "ip_address")
    readonly_fields = ("created_at", "ip_address", "user_agent", "details_display")
    
    def details_display(self, obj):
        import json
        if obj.details:
            return json.dumps(obj.details, indent=2)
        return "-"
    details_display.short_description = "Details (JSON)"

@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    list_display = ("user", "total_valuations", "last_valuation", "last_activity", "created_at")
    list_filter = ("total_valuations", "last_activity")
    search_fields = ("user__username",)
    readonly_fields = ("created_at", "last_activity", "last_valuation")
    
    # Show user status
    def user_status(self, obj):
        if obj.total_valuations == 0:
            return "New User"
        elif obj.total_valuations > 10:
            return "Power User"
        else:
            return "Active User"
    user_status.short_description = "Status"



# Add these admin classes after your existing ones
@admin.register(SwapCalculation)
class SwapCalculationAdmin(admin.ModelAdmin):
    list_display = ('id', 'user', 'current_brand', 'current_model', 
                   'current_value', 'target_price', 'swap_amount', 'created_at')
    list_filter = ('current_brand', 'created_at')
    search_fields = ('current_brand', 'current_model', 'user__username')

@admin.register(PopularPhoneTarget)
class PopularPhoneTargetAdmin(admin.ModelAdmin):
    list_display = ('name', 'brand', 'average_price', 'description')
    list_editable = ('average_price',)

# Custom admin header
admin.site.site_header = "📊 PhoneSwap Analytics"