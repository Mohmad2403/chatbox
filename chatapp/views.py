import json
from datetime import datetime
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt

# In-memory global list to store messages
messages = []

@csrf_exempt
def message_list(request):
    global messages
    
    if request.method == 'GET':
        return JsonResponse({'messages': messages}, status=200)
        
    elif request.method == 'POST':
        try:
            data = json.loads(request.body)
            username = data.get('username', '').strip()
            message_text = data.get('message', '').strip()
            
            if not username or not message_text:
                return JsonResponse({'error': 'Username and message are required.'}, status=400)
                
            new_message = {
                'username': username,
                'message': message_text,
                'timestamp': datetime.now().strftime("%Y-%m-%d %H:%M:%S")
            }
            
            messages.append(new_message)
            return JsonResponse({'success': True, 'message': 'Message sent successfully.'}, status=201)
            
        except json.JSONDecodeError:
            return JsonResponse({'error': 'Invalid JSON data.'}, status=400)
            
    return JsonResponse({'error': 'Method not allowed.'}, status=405)
