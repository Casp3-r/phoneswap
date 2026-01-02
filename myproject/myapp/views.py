import json
import os
from django.utils import timezone
from decimal import Decimal
from django.shortcuts import render, redirect, get_object_or_404
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt, csrf_protect
from django.contrib.auth.decorators import login_required
from django.views.decorators.http import require_POST
from django.contrib.auth.models import User
from django.contrib.auth import login, authenticate, logout
from django.contrib.auth.forms import UserCreationForm, AuthenticationForm
from django.contrib import messages
from django import forms
from django.db import models
import logging
from .models import Seller, ChatRoom, Message, Valuation, SwapCalculation, PopularPhoneTarget

# -----------------------
# Authentication Forms
# -----------------------

class LoginForm(AuthenticationForm):
    username = forms.CharField(
        widget=forms.TextInput(attrs={
            'class': 'w-full px-4 py-3 rounded-lg bg-gray-800 text-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500',
            'placeholder': 'Enter your username'
        })
    )
    password = forms.CharField(
        widget=forms.PasswordInput(attrs={
            'class': 'w-full px-4 py-3 rounded-lg bg-gray-800 text-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500',
            'placeholder': 'Enter your password'
        })
    )

class SignupForm(UserCreationForm):
    email = forms.EmailField(
        required=False,
        widget=forms.EmailInput(attrs={
            'class': 'w-full px-4 py-3 rounded-lg bg-gray-800 text-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500',
            'placeholder': 'Enter your email'
        })
    )
    
    class Meta:
        model = User
        fields = ['username', 'email', 'password1', 'password2']
    
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields['username'].widget.attrs.update({
            'class': 'w-full px-4 py-3 rounded-lg bg-gray-800 text-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500',
            'placeholder': 'Choose a username'
        })
        self.fields['password1'].widget.attrs.update({
            'class': 'w-full px-4 py-3 rounded-lg bg-gray-800 text-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500',
            'placeholder': 'Create a password'
        })
        self.fields['password2'].widget.attrs.update({
            'class': 'w-full px-4 py-3 rounded-lg bg-gray-800 text-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500',
            'placeholder': 'Confirm your password'
        })

# -----------------------
# Authentication Views
# -----------------------

def auth(request):
    track_activity(request, 'page_view', {'page': 'auth'})
    # If user is already authenticated, redirect to home
    if request.user.is_authenticated:
        # Check for pending valuation BEFORE redirecting
        pending_valuation = request.session.get('pending_valuation')
        if pending_valuation:
            # Save it for the home view to use
            request.session['restore_valuation'] = pending_valuation
            # Clear the pending session data
            request.session.pop('pending_valuation', None)
        return redirect('home')
    
    login_form = LoginForm()
    signup_form = SignupForm()
    auto_show_login = False
    
    if request.method == 'POST':
        form_type = request.POST.get('form_type')
        print(f"Form type: {form_type}")  # Debug
        
        if form_type == 'login':
            login_form = LoginForm(request, data=request.POST)
            if login_form.is_valid():
                user = login_form.get_user()
                login(request, user)
                print(f"Login successful: {user.username}")  # Debug
                
                # Redirect to intended page after login if stored
                next_url = request.session.pop('redirect_after_login', None)
                if next_url:
                    return redirect(next_url)
                
                messages.success(request, f'Welcome back, {user.username}!')
                return redirect('home')
            else:
                print("Login failed")  # Debug
                messages.error(request, 'Invalid username or password')
                
        elif form_type == 'signup':
            signup_form = SignupForm(request.POST)
            if signup_form.is_valid():
                user = signup_form.save()
                print(f"Signup successful: {user.username}")  # Debug
                
                # Store flag in session to show login tab
                request.session['show_login_tab'] = True
                request.session['new_username'] = user.username
                
                messages.success(request, 'Account created successfully! Please login to continue.')
                return redirect('auth')
            else:
                print("Signup failed")  # Debug
                for field, errors in signup_form.errors.items():
                    for error in errors:
                        messages.error(request, f"{field}: {error}")
    
    # Check if we should show login tab (after signup redirect)
    if request.session.get('show_login_tab'):
        auto_show_login = True
        # Pre-fill the login form
        new_username = request.session.pop('new_username', None)
        if new_username:
            login_form = LoginForm(initial={'username': new_username})
        # Clear the flag
        request.session.pop('show_login_tab', None)
    
    context = {
        'login_form': login_form,
        'signup_form': signup_form,
        'auto_show_login': auto_show_login,
    }
    
    print(f"Rendering with auto_show_login: {auto_show_login}")  # Debug
    return render(request, 'myapp/auth.html', context)

@csrf_protect
def user_logout(request):
    # Debug: Check if user is authenticated before logout
    print(f"User before logout: {request.user}, Authenticated: {request.user.is_authenticated}")
    
    # Perform logout
    logout(request)
    
    # Debug: Check if user is authenticated after logout
    print(f"User after logout: {request.user}, Authenticated: {request.user.is_authenticated}")
    
    # Clear session data
    request.session.flush()
    
    messages.success(request, 'You have been logged out successfully.')
    return redirect('home')

# -----------------------
# Main Application Views
# -----------------------

def home(request):
    track_activity(request, 'page_view', {'page': 'home'})
    sellers = Seller.objects.all()
    chats = []
    if request.user.is_authenticated:
        chats = ChatRoom.objects.filter(vendor=request.user) | ChatRoom.objects.filter(customer=request.user)
    
    # Check if there's a valuation to restore
    restore_valuation = None
    if request.user.is_authenticated:
        # First check session
        restore_valuation = request.session.pop('restore_valuation', None)
        
        # If not in session, check cookie
        if not restore_valuation:
            pending_cookie = request.COOKIES.get('pending_valuation')
            if pending_cookie:
                try:
                    restore_valuation = json.loads(pending_cookie)
                except:
                    restore_valuation = None
    
    context = {
        "sellers": sellers,
        "chats": chats,
        "restore_valuation": restore_valuation,  # Pass to template
    }
    
    
    return render(request, "myapp/home.html", context)

@require_POST
def calculate_swap_api(request):
    """Simple swap calculation API"""
    try:
        # Get data
        data = json.loads(request.body) if request.body else request.POST
        
        # Validate
        current_value = float(data.get('current_value', 0))
        target_price = float(data.get('target_price', 0))
        
        if current_value <= 0 or target_price <= 0:
            return JsonResponse({
                'success': False,
                'error': 'Invalid values'
            })
        
        # Simple calculation
        swap_amount = target_price - current_value
        
        # Apply simple rules
        if swap_amount > 0 and swap_amount < 10000:
            swap_amount = 10000  # Minimum add-on
        
        # Save calculation
        swap = SwapCalculation.objects.create(
            user=request.user if request.user.is_authenticated else None,
            session_id=request.session.session_key if hasattr(request, 'session') else None,
            current_brand=data.get('brand', ''),
            current_model=data.get('model', ''),
            current_storage=data.get('storage', ''),
            current_value=current_value,
            target_price=target_price,
            swap_amount=swap_amount,
        )
        
        # Get popular phones for recommendations
        recommendations = PopularPhoneTarget.objects.all()[:4]
        rec_data = [
            {
                'name': rec.name,
                'price': float(rec.average_price),
                'description': rec.description
            }
            for rec in recommendations
        ]
        
        # Response
        return JsonResponse({
            'success': True,
            'data': {
                'currentValue': current_value,
                'targetPrice': target_price,
                'swapAmount': swap_amount,
                'message': get_swap_message(swap_amount),
                'icon': get_swap_icon(swap_amount),
                'percentageDifference': round((swap_amount / current_value) * 100, 1),
                'isPositiveSwap': swap_amount > 0,
            },
            'recommendations': rec_data
        })
        
    except Exception as e:
        return JsonResponse({
            'success': False,
            'error': str(e)
        })

def get_swap_message(amount):
    if amount > 0:
        return f"Add ₦{amount:,.0f} to swap"
    elif amount < 0:
        return f"You get ₦{abs(amount):,.0f} back"
    else:
        return "Perfect swap! No extra payment"

def get_swap_icon(amount):
    if amount > 0:
        return "💰"
    elif amount < 0:
        return "💎"
    else:
        return "🤝"

@require_POST
def save_swap_history(request):
    """Save swap to user's history"""
    try:
        data = json.loads(request.body)
        
        # Simple validation
        required_fields = ['current_value', 'target_price', 'swap_amount']
        for field in required_fields:
            if field not in data:
                return JsonResponse({'success': False, 'error': f'Missing {field}'})
        
        # Save
        SwapCalculation.objects.create(
            user=request.user if request.user.is_authenticated else None,
            current_value=data['current_value'],
            target_price=data['target_price'],
            swap_amount=data['swap_amount'],
            current_brand=data.get('brand', ''),
            current_model=data.get('model', ''),
            current_storage=data.get('storage', ''),
        )
        
        return JsonResponse({'success': True})
        
    except Exception as e:
        return JsonResponse({'success': False, 'error': str(e)})

@login_required
def profile(request):
    # Redirect to home with message
    messages.info(request, '👤 Profile management is coming soon in the next update!')
    return redirect('home')

@login_required
def chat(request):
    # Redirect to home with message
    messages.info(request, '💬 Chat feature is under development. Stay tuned!')
    return redirect('home')

def tips(request):
    # Redirect to home with message
    messages.info(request, '📚 Tips & Guides section is coming soon! We\'re working on helpful content.')
    return redirect('home')

def about(request):
    # Redirect to home with message
    messages.info(request, 'ℹ️ About page is currently under construction!')
    return redirect('home')

# -----------------------
# Chat Views
# -----------------------

@login_required
def chat_list(request):
    # Just redirect to the main chat page
    return redirect("chat")

@login_required
def chat_detail(request, chat_id):
    # Redirect to home with message
    messages.info(request, '💬 Chat feature is under development. Stay tuned!')
    return redirect('home')

@login_required
def start_chat(request, vendor_id):
    # Redirect to home with message
    messages.info(request, '💬 Chat feature is under development. Stay tuned!')
    return redirect('home')

@csrf_exempt
@login_required
def test_message_save(request, chat_id):
    # Redirect to home with message
    messages.info(request, '💬 Chat feature is under development. Stay tuned!')
    return redirect('home')



# ==================== TRACKING HELPERS ====================

def track_activity(request, activity_type, details=None, user=None):
    """Track any user activity"""
    from myapp.models import UserActivity
    
    try:
        # Determine user
        if user:
            tracking_user = user
        else:
            tracking_user = request.user if request.user.is_authenticated else None
        
        # Create activity record
        UserActivity.objects.create(
            user=tracking_user,
            activity_type=activity_type,
            details=details or {},
            ip_address=request.META.get('REMOTE_ADDR'),
            user_agent=request.META.get('HTTP_USER_AGENT', '')[:500]
        )
        
        # Return success
        return True
        
    except Exception as e:
        # Don't crash the app if tracking fails
        print(f"📊 Tracking error ({activity_type}): {e}")
        return False


def track_valuation_from_request(request, data):
    """Create a Valuation record from request data"""
    from myapp.models import Valuation
    
    try:
        # Get user if authenticated
        user = request.user if request.user.is_authenticated else None
        
        # Create valuation record
        valuation = Valuation.objects.create(
            user=user,
            brand=data.get('brand', ''),
            model=data.get('model', ''),
            storage=data.get('storage', ''),
            battery_health=int(data.get('battery', 100)),
            issues=data.get('issues', []),
            base_value=float(data.get('base_value', 0)),
            final_value=float(data.get('final_value', 0)),
            health_data=data.get('health_data', {}),
            improvement_tips=data.get('improvement_tips', []),
            score=int(data.get('score', 0)),
            ip_address=request.META.get('REMOTE_ADDR'),
            user_agent=request.META.get('HTTP_USER_AGENT', '')[:500]
        )
        
        # Track the activity
        track_activity(request, 'valuation_completed', {
            'brand': data.get('brand'),
            'model': data.get('model'),
            'storage': data.get('storage'),
            'score': data.get('score', 0),
            'final_value': data.get('final_value', 0)
        }, user=user)
        
        print(f"📊 Valuation tracked: {valuation}")
        return valuation
        
    except Exception as e:
        print(f"📊 Valuation tracking error: {e}")
        return None

# -----------------------
# Phone Valuation Views 
# -----------------------

logger = logging.getLogger(__name__)

# Paths
PROJECT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASEPRICES_PATH = os.path.join(PROJECT_DIR, "myapp", "static", "baseprices.json")

def load_base_prices():
    """Load base prices from JSON file."""
    try:
        with open(BASEPRICES_PATH, "r", encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        logger.warning(f"baseprices.json not found at {BASEPRICES_PATH}")
        return {}
    except json.JSONDecodeError:
        logger.error(f"baseprices.json is invalid JSON at {BASEPRICES_PATH}")
        return {}

# Load base prices once at module load
BASE_PRICES = load_base_prices()

# Simple issue deductions (no multipliers)
ISSUE_DEDUCTIONS = {
    "noFaceId": 20000,
    "noTrueTone": 8000,
    "touchIdBad": 15000,
    "changedScreen": 25000,
    "changedBattery": 12000,
    "changedCamera": 18000,
    "changedIc": 30000,
    "passcodeLocked": 10000,
    "icloudLocked": 50000,
    "esimLocked": 8000,
    "simLocked": 5000,
    "icDamaged": 35000,
    "speakerBad": 7000,
    "cameraDamaged": 15000,
    "screenCracked": 30000,
    "backCracked": 20000,
    "bodyScratches": 5000,
}

def get_base_price(brand, model, storage):
    """Get base price with proper fallback logic"""
    # Try brand -> model -> storage hierarchy first
    base_value = BASE_PRICES.get(brand, {}).get(model, {}).get(storage)
    
    # Try direct model -> storage lookup
    if base_value is None:
        base_value = BASE_PRICES.get(model, {}).get(storage)
    
    # Try brand -> model lookup (take first storage value)
    if base_value is None:
        model_prices = BASE_PRICES.get(brand, {}).get(model, {})
        if model_prices and isinstance(model_prices, dict):
            first_storage_price = list(model_prices.values())[0]
            base_value = first_storage_price
    
    # Try direct model lookup
    if base_value is None:
        base_value = BASE_PRICES.get(model)
    
    # Final fallback
    if base_value is None:
        base_value = 400000
        logger.warning(f"No base price found for {brand} {model} {storage}, using fallback: {base_value}")
    
    return Decimal(base_value)

@csrf_exempt
def save_pending_valuation(request):
    """Save valuation before login"""
    if request.method != 'POST':
        return JsonResponse({'error': 'Invalid method'}, status=405)
    
    try:
        data = json.loads(request.body)
        
        # Validate required fields
        required_fields = ['brand', 'model', 'storage']
        for field in required_fields:
            if field not in data:
                return JsonResponse({'error': f'Missing field: {field}'}, status=400)
        
        # Save to session
        request.session['pending_valuation'] = {
            'brand': data.get('brand'),
            'model': data.get('model'),
            'storage': data.get('storage'),
            'battery': data.get('battery', 85),
            'no_issues': data.get('no_issues', False),
            'issues': data.get('issues', []),
            'step': data.get('step', 2),
            'timestamp': timezone.now().isoformat()
        }
        
        # Also save to cookie via response
        response = JsonResponse({'success': True, 'message': 'Valuation saved'})
        
        # Set cookie that will be available after login
        cookie_data = json.dumps(request.session['pending_valuation'])
        response.set_cookie(
            'pending_valuation',
            cookie_data,
            max_age=3600,  # 1 hour
            httponly=False,  # Allow JavaScript to read it
            samesite='Lax'
        )
        
        return response
        
    except json.JSONDecodeError:
        return JsonResponse({'error': 'Invalid JSON'}, status=400)
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)

@csrf_exempt
def calculate_value(request):
    """Simple valuation endpoint - NO multipliers here"""
    if request.method != "POST":
        return JsonResponse({"error": "Invalid request"}, status=400)

    # Extract POST data
    brand = request.POST.get("brand")
    model = request.POST.get("model")
    storage = request.POST.get("storage")
    battery = request.POST.get("battery", 100)
    issues = request.POST.getlist("issues[]", [])
    # Frontend will send pre-calculated values
    base_value = request.POST.get("base_value")
    final_value = request.POST.get("final_value")

    # Validate required fields
    if not all([brand, model, storage]):
        return JsonResponse({"error": "Missing required fields: brand, model, storage"}, status=400)

    # Track valuation start
    track_activity(request, 'valuation_started', {
        'brand': brand,
        'model': model,
        'storage': storage
    })

    try:
        battery = int(battery)
        if battery < 0 or battery > 100:
            return JsonResponse({"error": "Battery health must be between 0-100%"}, status=400)
    except ValueError:
        return JsonResponse({"error": "Battery health must be a valid number"}, status=400)

    # Use values from frontend (already calculated with multipliers)
    if base_value:
        base_value = Decimal(base_value)
    else:
        # Fallback: get base price
        base_value = get_base_price(brand, model, storage)

    if final_value:
        final_value = Decimal(final_value)
    else:
        # Fallback: calculate without multipliers
        final_value = base_value

        # Apply battery deduction ONLY for iPhones below 80%
        if brand == "iPhone" and battery < 80:
            battery_multiplier = Decimal(battery) / Decimal(100)
            final_value *= battery_multiplier

        # Calculate deductions
        total_deduction = Decimal(0)
        for issue in issues:
            deduction = ISSUE_DEDUCTIONS.get(issue, 0)
            total_deduction += Decimal(deduction)
        
        final_value -= total_deduction
        final_value = max(final_value, Decimal(0))

    # Health calculation
    health_data = {
        "battery": battery,
        "screen": 100 if "screenCracked" not in issues and "changedScreen" not in issues else 60,
        "speaker": 100 if "speakerBad" not in issues else 70,
        "camera": 100 if "cameraDamaged" not in issues and "changedCamera" not in issues else 65,
    }

    # Score calculation
    if brand == "iPhone" and battery < 80:
        original_value = base_value * (Decimal(battery) / Decimal(100))
    else:
        original_value = base_value

    total_deduction = base_value - final_value
    deduction_percentage = (total_deduction / original_value * 100) if original_value > 0 else 0
    score = max(0, 100 - int(deduction_percentage))

    # Simple improvement tips
    improvement_tips = []
    for issue in issues:
        deduction = ISSUE_DEDUCTIONS.get(issue, 0)
        if deduction > 0:
            improvement_tips.append({
                "label": issue.replace("_", " ").title(),
                "price": deduction,
                "fix_cost": f"~₦{deduction:,}",
            })

    if battery < 80 and brand == "iPhone":
        improvement_tips.append({
            "label": "Battery Replacement",
            "price": 18000,
            "fix_cost": "~₦18,000",
        })

    # Prepare response
    result = {
        "base_value": float(base_value),
        "final_value": float(final_value),
        "deduction": float(total_deduction),
        "health": health_data,
        "tips": improvement_tips,
        "score": int(score),
        "brand": brand,
        "model": model,
        "storage": storage,
    }
    # ======== TRACK THE VALUATION ========
    valuation_data = {
        'brand': brand,
        'model': model,
        'storage': storage,
        'battery': battery,
        'issues': issues,
        'base_value': base_value or 0,
        'final_value': final_value or 0,
        'health_data': health_data,
        'improvement_tips': improvement_tips,
        'score': score
    }

    # Save valuation to database
    track_valuation_from_request(request, valuation_data)
    
    # Track completion
    track_activity(request, 'valuation_completed', {
        'brand': brand,
        'model': model,
        'score': score,
        'final_value': final_value
    })

    # Save valuation to DB if user authenticated
    if request.user.is_authenticated:
        try:
            Valuation.objects.create(
                user=request.user,
                brand=brand,
                model=model,
                storage=storage,
                battery_health=battery,
                issues=issues,
                base_value=base_value,
                final_value=final_value,
                health_data=health_data,
                improvement_tips=improvement_tips,
                score=score,
            )
        except Exception as e:
            logger.error(f"Error saving valuation: {e}")

    # Save to session for quick access
    request.session["last_valuation"] = result
    request.session["last_valuation_date"] = timezone.now().isoformat()

    return JsonResponse(result)