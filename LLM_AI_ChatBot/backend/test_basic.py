#!/usr/bin/env python3
"""
Basic functionality tests for the LLM Agent Chatbot
"""
import sys
import os
from pathlib import Path

# Add the app directory to Python path
sys.path.insert(0, str(Path(__file__).parent / "app"))

def test_imports():
    """Test that all modules can be imported"""
    try:
        import settings
        import models
        import utils
        import tools
        import rag
        import agent
        print("✅ All modules imported successfully")
        return True
    except ImportError as e:
        print(f"❌ Import error: {e}")
        return False

def test_database():
    """Test database connection and basic operations"""
    try:
        import sqlite3
        from pathlib import Path
        
        db_path = Path(__file__).parent / "data" / "orders.db"
        if not db_path.exists():
            print("❌ Database file not found")
            return False
            
        conn = sqlite3.connect(db_path)
        cur = conn.cursor()
        
        # Test orders table
        cur.execute("SELECT COUNT(*) FROM orders")
        order_count = cur.fetchone()[0]
        print(f"✅ Orders table: {order_count} records found")
        
        # Test tickets table
        cur.execute("SELECT COUNT(*) FROM tickets")
        ticket_count = cur.fetchone()[0]
        print(f"✅ Tickets table: {ticket_count} records found")
        
        conn.close()
        return True
    except Exception as e:
        print(f"❌ Database test failed: {e}")
        return False

def test_utils():
    """Test utility functions"""
    try:
        import utils
        
        # Test order ID validation
        assert utils.validate_order_id("ORD101") == True
        assert utils.validate_order_id("ABC123") == False
        print("✅ Order ID validation works")
        
        # Test input sanitization
        assert utils.sanitize_input("<script>alert('xss')</script>") == "scriptalert(xss)"
        print("✅ Input sanitization works")
        
        # Test ticket args parsing
        order_id, issue = utils.parse_ticket_args("ORD101 | Damaged item")
        assert order_id == "ORD101"
        assert issue == "Damaged item"
        print("✅ Ticket args parsing works")
        
        return True
    except Exception as e:
        print(f"❌ Utils test failed: {e}")
        return False

def test_rag():
    """Test RAG functionality"""
    try:
        import rag
        
        # Test vector store loading
        vs = rag.build_or_load_vectorstore()
        print("✅ Vector store loaded successfully")
        
        # Test retrieval
        result = rag.retrieve("test query", k=1)
        print("✅ RAG retrieval works")
        
        return True
    except Exception as e:
        print(f"❌ RAG test failed: {e}")
        return False

def main():
    """Run all tests"""
    print("🧪 Running basic functionality tests...\n")
    
    tests = [
        ("Module Imports", test_imports),
        ("Database", test_database),
        ("Utilities", test_utils),
        ("RAG", test_rag),
    ]
    
    passed = 0
    total = len(tests)
    
    for test_name, test_func in tests:
        print(f"Testing {test_name}...")
        if test_func():
            passed += 1
        print()
    
    print(f"📊 Test Results: {passed}/{total} tests passed")
    
    if passed == total:
        print("🎉 All tests passed! The application is ready to run.")
        return 0
    else:
        print("⚠️  Some tests failed. Please check the errors above.")
        return 1

if __name__ == "__main__":
    sys.exit(main())

