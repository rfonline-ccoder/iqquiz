import requests
import sys
import json

def test_specific_e2e_data():
    """Test with the exact data mentioned in the review request"""
    base_url = "https://knowledge-game-2.preview.emergentagent.com/api"
    
    print("🔍 Testing E2E Backend with Specific Data...")
    
    # Test data from review request
    test_data = {
        "first_name": "Марко",  # Marko in Russian
        "last_name": "Тестер",  # Tester in Russian  
        "email": "marco@test.si",
        "phone": "+386123456789",
        "region": "Gorenjska",  # Should be in Slovenian
        "question": "Какая столица Словении?",  # "What is the capital of Slovenia?" in Russian
        "answer_a": "Любляна",  # Ljubljana in Russian
        "answer_b": "Марибор",  # Maribor in Russian
        "answer_c": "Цель",     # Celje in Russian
        "answer_d": "Крань",    # Kranj in Russian
        "correct_answer": "a"
    }
    
    try:
        # Submit the question
        response = requests.post(
            f"{base_url}/submit-question",
            json=test_data,
            headers={'Content-Type': 'application/json'},
            timeout=10
        )
        
        print(f"Response Status: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 200:
            response_data = response.json()
            if response_data.get('status') == 'success':
                print("✅ E2E Backend test passed - Question submitted successfully")
                question_id = response_data.get('id')
                print(f"Question ID: {question_id}")
                
                # Verify the question was saved
                get_response = requests.get(f"{base_url}/questions", timeout=10)
                if get_response.status_code == 200:
                    questions_data = get_response.json()
                    questions = questions_data.get('questions', [])
                    
                    # Find our question
                    our_question = None
                    for q in questions:
                        if q.get('id') == question_id:
                            our_question = q
                            break
                    
                    if our_question:
                        print("✅ Question found in database")
                        print(f"Stored question: {json.dumps(our_question, indent=2, ensure_ascii=False)}")
                        return True
                    else:
                        print("❌ Question not found in database")
                        return False
                else:
                    print(f"❌ Failed to retrieve questions: {get_response.status_code}")
                    return False
            else:
                print(f"❌ Unexpected response: {response_data}")
                return False
        else:
            print(f"❌ Failed to submit question: {response.status_code}")
            print(f"Error: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ Error during E2E test: {str(e)}")
        return False

if __name__ == "__main__":
    success = test_specific_e2e_data()
    sys.exit(0 if success else 1)