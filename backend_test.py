import requests
import sys
import json
from datetime import datetime

class QuizIQAPITester:
    def __init__(self, base_url="https://knowledge-game-2.preview.emergentagent.com/api"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}" if endpoint else self.base_url
        if headers is None:
            headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            print(f"Response Status: {response.status_code}")
            
            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    print(f"Response: {json.dumps(response_data, indent=2)}")
                    return True, response_data
                except:
                    return True, response.text
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"Response: {response.text}")
                self.failed_tests.append(f"{name}: Expected {expected_status}, got {response.status_code}")
                return False, {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.failed_tests.append(f"{name}: {str(e)}")
            return False, {}

    def test_health_check(self):
        """Test health endpoint"""
        return self.run_test("Health Check", "GET", "health", 200)

    def test_get_regions(self):
        """Test regions endpoint"""
        success, response = self.run_test("Get Slovenia Regions", "GET", "regions", 200)
        if success and 'regions' in response:
            regions = response['regions']
            expected_regions = [
                "Posavska", "Savinjska", "Gorenjska", "Goriška", 
                "Obalno-kraška", "Osrednjeslovenska", "Primorsko-notranjska", 
                "Pomurska", "Podravska", "Koroška", "Zasavska"
            ]
            if len(regions) == 11 and all(region in expected_regions for region in regions):
                print("✅ All 11 Slovenia regions found correctly")
                return True
            else:
                print(f"❌ Region validation failed. Expected 11 regions, got {len(regions)}")
                self.failed_tests.append("Regions validation: Incorrect regions returned")
                return False
        return success

    def test_submit_valid_question(self):
        """Test submitting a valid question"""
        test_data = {
            "first_name": "Test",
            "last_name": "User",
            "email": "test@example.com",
            "phone": "+386123456789",
            "region": "Gorenjska",
            "question": "What is the capital of Slovenia?",
            "answer_a": "Ljubljana",
            "answer_b": "Maribor",
            "answer_c": "Celje",
            "answer_d": "Kranj",
            "correct_answer": "a"
        }
        
        success, response = self.run_test(
            "Submit Valid Question", 
            "POST", 
            "submit-question", 
            200, 
            test_data
        )
        
        if success and response.get('status') == 'success':
            print("✅ Question submitted successfully")
            return True, response.get('id')
        return False, None

    def test_submit_invalid_region(self):
        """Test submitting question with invalid region"""
        test_data = {
            "first_name": "Test",
            "last_name": "User",
            "email": "test@example.com",
            "phone": "+386123456789",
            "region": "InvalidRegion",
            "question": "Test question?",
            "answer_a": "A",
            "answer_b": "B",
            "answer_c": "C",
            "answer_d": "D",
            "correct_answer": "a"
        }
        
        return self.run_test(
            "Submit Invalid Region", 
            "POST", 
            "submit-question", 
            400, 
            test_data
        )

    def test_submit_invalid_email(self):
        """Test submitting question with invalid email"""
        test_data = {
            "first_name": "Test",
            "last_name": "User",
            "email": "invalid-email",
            "phone": "+386123456789",
            "region": "Gorenjska",
            "question": "Test question?",
            "answer_a": "A",
            "answer_b": "B",
            "answer_c": "C",
            "answer_d": "D",
            "correct_answer": "a"
        }
        
        return self.run_test(
            "Submit Invalid Email", 
            "POST", 
            "submit-question", 
            422, 
            test_data
        )

    def test_submit_invalid_correct_answer(self):
        """Test submitting question with invalid correct answer"""
        test_data = {
            "first_name": "Test",
            "last_name": "User",
            "email": "test@example.com",
            "phone": "+386123456789",
            "region": "Gorenjska",
            "question": "Test question?",
            "answer_a": "A",
            "answer_b": "B",
            "answer_c": "C",
            "answer_d": "D",
            "correct_answer": "e"  # Invalid - should be a, b, c, or d
        }
        
        return self.run_test(
            "Submit Invalid Correct Answer", 
            "POST", 
            "submit-question", 
            400, 
            test_data
        )

    def test_get_questions(self):
        """Test getting all questions"""
        success, response = self.run_test("Get All Questions", "GET", "questions", 200)
        if success and 'questions' in response and 'count' in response:
            print(f"✅ Found {response['count']} questions in database")
            return True
        return success

    def test_missing_required_fields(self):
        """Test submitting question with missing required fields"""
        test_data = {
            "first_name": "Test",
            # Missing last_name, email, etc.
            "region": "Gorenjska",
            "question": "Test question?"
        }
        
        return self.run_test(
            "Submit Missing Required Fields", 
            "POST", 
            "submit-question", 
            422, 
            test_data
        )

def main():
    print("🚀 Starting QuizIQ API Testing...")
    print("=" * 50)
    
    tester = QuizIQAPITester()
    
    # Run all tests
    print("\n📋 Running Backend API Tests:")
    
    # Basic connectivity tests
    tester.test_health_check()
    tester.test_get_regions()
    tester.test_get_questions()
    
    # Question submission tests
    success, question_id = tester.test_submit_valid_question()
    
    # Validation tests
    tester.test_submit_invalid_region()
    tester.test_submit_invalid_email()
    tester.test_submit_invalid_correct_answer()
    tester.test_missing_required_fields()
    
    # Print final results
    print("\n" + "=" * 50)
    print(f"📊 TEST RESULTS:")
    print(f"Tests Run: {tester.tests_run}")
    print(f"Tests Passed: {tester.tests_passed}")
    print(f"Tests Failed: {tester.tests_run - tester.tests_passed}")
    
    if tester.failed_tests:
        print(f"\n❌ FAILED TESTS:")
        for failed_test in tester.failed_tests:
            print(f"  - {failed_test}")
    else:
        print(f"\n✅ ALL TESTS PASSED!")
    
    success_rate = (tester.tests_passed / tester.tests_run) * 100 if tester.tests_run > 0 else 0
    print(f"Success Rate: {success_rate:.1f}%")
    
    return 0 if tester.tests_passed == tester.tests_run else 1

if __name__ == "__main__":
    sys.exit(main())