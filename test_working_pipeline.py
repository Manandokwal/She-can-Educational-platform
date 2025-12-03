import requests
import json

# Test the working Airia pipeline directly
url = "https://prodaus.api.airia.ai/v2/PipelineExecution/eacc757c-c433-414f-90b2-e40d7710e530"

payload = {
    "userInput": "Hello, how are you?",
    "asyncOutput": False
}

headers = {
    "X-API-KEY": "ak-MTg1MzA4MzE2OXwxNzU3NjY1Njg1ODQwfHRpLVJGTlZJRVJsZGtoaFkyc2dWR1Z1WVc1MElERTN8MXwyMTgxMDE3OTM3",
    "Content-Type": "application/json"
}

print("Testing Airia API...")
print(f"URL: {url}")
print(f"Payload: {json.dumps(payload, indent=2)}")
print("\nSending request...\n")

try:
    response = requests.post(url, headers=headers, json=payload, timeout=120)
    
    print(f"Status Code: {response.status_code}")
    print(f"\nResponse Headers:")
    for key, value in response.headers.items():
        print(f"  {key}: {value}")
    
    print(f"\nResponse Body:")
    try:
        response_json = response.json()
        print(json.dumps(response_json, indent=2))
    except:
        print(response.text)
        
except Exception as e:
    print(f"Error: {e}")
