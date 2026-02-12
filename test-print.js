#!/usr/bin/env node

/**
 * Test script to verify the print server is working
 * Usage: node test-print.js
 */

const http = require('http');

const testData = {
  sale: {
    sale_id: 'TEST-001',
    created_at: new Date().toISOString(),
    items: [
      {
        product_name: 'Test Product 1',
        qty: 2,
        price: 10.50
      },
      {
        product_name: 'Test Product 2',
        qty: 1,
        price: 25.00
      }
    ],
    total_amount: 46.00,
    payment_method: 'Cash',
    customer_name: 'Test Customer'
  },
  storeName: 'Test Store',
  soldBy: 'Test Cashier',
  amountPaid: 50.00,
  change: 4.00,
  currency: 'GHS',
  address: '123 Test Street, Test City',
  phone: '+233 123 456 789',
  footer: 'Thank you for testing!'
};

function testPrint() {
  const postData = JSON.stringify(testData);
  
  const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/print',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(postData)
    }
  };
  
  console.log('Sending test print request...');
  
  const req = http.request(options, (res) => {
    let data = '';
    
    res.on('data', (chunk) => {
      data += chunk;
    });
    
    res.on('end', () => {
      console.log('Response status:', res.statusCode);
      console.log('Response:', data);
      
      try {
        const result = JSON.parse(data);
        if (result.success) {
          console.log('✓ Print successful!');
        } else {
          console.error('✗ Print failed:', result.error);
        }
      } catch (e) {
        console.error('Failed to parse response:', e.message);
      }
    });
  });
  
  req.on('error', (error) => {
    console.error('Connection error:', error.message);
    console.log('\nMake sure the print server is running!');
    console.log('Start it with: npm start');
  });
  
  req.write(postData);
  req.end();
}

function testHealth() {
  const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/health',
    method: 'GET'
  };
  
  console.log('Checking server health...');
  
  const req = http.request(options, (res) => {
    let data = '';
    
    res.on('data', (chunk) => {
      data += chunk;
    });
    
    res.on('end', () => {
      console.log('Health check response:', data);
      console.log('');
      
      // Now test print
      testPrint();
    });
  });
  
  req.on('error', (error) => {
    console.error('Server not reachable:', error.message);
    console.log('\nMake sure the print server is running!');
    console.log('Start it with: npm start');
  });
  
  req.end();
}

// Run tests
console.log('=== Kwikbi Print Server Test ===\n');
testHealth();
