// Simple API Test Script using built-in fetch (Node 18+)

const API_BASE = 'http://localhost:3000';

const COLORS = {
    reset: '\x1b[0m',
    green: '\x1b[32m',
    red: '\x1b[31m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    cyan: '\x1b[36m'
};

let testsPassed = 0;
let testsFailed = 0;

function log(message, color = 'reset') {
    console.log(`${COLORS[color]}${message}${COLORS.reset}`);
}

function logTest(name, passed, details = '') {
    if (passed) {
        log(`✓ ${name}`, 'green');
        testsPassed++;
    } else {
        log(`✗ ${name}`, 'red');
        if (details) log(`  ${details}`, 'yellow');
        testsFailed++;
    }
}

async function testHealthCheck() {
    log('\n=== Testing Health Check ===', 'cyan');
    try {
        const response = await fetch(`${API_BASE}/health`);
        const data = await response.json();
        logTest('Gateway health check', response.status === 200);
        logTest('Gateway is OK', data.gateway === 'OK');
        logTest('Events service is OK', data.services.events === 'OK');
        logTest('Notifications service is OK', data.services.notifications === 'OK');
        log(`Response: ${JSON.stringify(data, null, 2)}`, 'blue');
    } catch (error) {
        logTest('Health check', false, error.message);
    }
}

async function testGatewayInfo() {
    log('\n=== Testing Gateway Info ===', 'cyan');
    try {
        const response = await fetch(`${API_BASE}/`);
        const data = await response.json();
        logTest('Gateway info endpoint', response.status === 200);
        logTest('Has endpoints info', data.endpoints !== undefined);
        log(`Response: ${JSON.stringify(data, null, 2)}`, 'blue');
    } catch (error) {
        logTest('Gateway info', false, error.message);
    }
}

async function testEventsService() {
    log('\n=== Testing Events Service ===', 'cyan');

    // Test 1: Create Event
    let eventId;
    try {
        const eventData = {
            title: 'Test Conference 2025',
            description: 'Automated test event',
            date: '2025-06-15',
            location: 'Test City',
            capacity: 100
        };
        const response = await fetch(`${API_BASE}/api/events`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(eventData)
        });
        const data = await response.json();
        logTest('Create event', response.status === 201 && data.success);
        eventId = data.data.id;
        log(`Created event ID: ${eventId}`, 'blue');
    } catch (error) {
        logTest('Create event', false, error.message);
        return;
    }

    // Test 2: Get All Events
    try {
        const response = await fetch(`${API_BASE}/api/events`);
        const data = await response.json();
        logTest('Get all events', response.status === 200 && data.success);
        logTest('Events list is array', Array.isArray(data.data));
        logTest('Events count matches', data.count === data.data.length);
        log(`Total events: ${data.count}`, 'blue');
    } catch (error) {
        logTest('Get all events', false, error.message);
    }

    // Test 3: Get Specific Event
    try {
        const response = await fetch(`${API_BASE}/api/events/${eventId}`);
        const data = await response.json();
        logTest('Get specific event', response.status === 200 && data.success);
        logTest('Event ID matches', data.data.id === eventId);
        log(`Event: ${data.data.title}`, 'blue');
    } catch (error) {
        logTest('Get specific event', false, error.message);
    }

    // Test 4: Update Event
    try {
        const updateData = {
            title: 'Updated Test Conference 2025',
            capacity: 150
        };
        const response = await fetch(`${API_BASE}/api/events/${eventId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updateData)
        });
        const data = await response.json();
        logTest('Update event', response.status === 200 && data.success);
        logTest('Event title updated', data.data.title === updateData.title);
        log(`Updated title: ${data.data.title}`, 'blue');
    } catch (error) {
        logTest('Update event', false, error.message);
    }

    // Test 5: Delete Event
    try {
        const response = await fetch(`${API_BASE}/api/events/${eventId}`, {
            method: 'DELETE'
        });
        const data = await response.json();
        logTest('Delete event', response.status === 200 && data.success);
        log('Event deleted successfully', 'blue');
    } catch (error) {
        logTest('Delete event', false, error.message);
    }

    // Test 6: Verify Deletion
    try {
        const response = await fetch(`${API_BASE}/api/events/${eventId}`);
        logTest('Verify deletion', response.status === 404);
    } catch (error) {
        logTest('Verify deletion', false, error.message);
    }
}

async function testNotificationsService() {
    log('\n=== Testing Notifications Service ===', 'cyan');

    // Test 1: Send Email Notification
    let emailNotifId;
    try {
        const emailData = {
            to: 'test@example.com',
            subject: 'Test Email',
            message: 'This is a test email notification',
            eventId: 1
        };
        const response = await fetch(`${API_BASE}/api/notify/email`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(emailData)
        });
        const data = await response.json();
        logTest('Send email notification', response.status === 202 && data.success);
        emailNotifId = data.notificationId;
        log(`Email notification ID: ${emailNotifId}`, 'blue');
    } catch (error) {
        logTest('Send email notification', false, error.message);
    }

    // Test 2: Send SMS Notification
    let smsNotifId;
    try {
        const smsData = {
            phone: '+33612345678',
            message: 'This is a test SMS notification'
        };
        const response = await fetch(`${API_BASE}/api/notify/sms`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(smsData)
        });
        const data = await response.json();
        logTest('Send SMS notification', response.status === 200 && data.success);
        smsNotifId = data.notificationId;
        log(`SMS notification ID: ${smsNotifId}`, 'blue');
    } catch (error) {
        logTest('Send SMS notification', false, error.message);
    }

    // Test 3: Check Email Notification Status
    if (emailNotifId) {
        try {
            const response = await fetch(`${API_BASE}/api/notify/status/${emailNotifId}`);
            const data = await response.json();
            logTest('Check email notification status', response.status === 200 && data.success);
            logTest('Email notification sent', data.data.status === 'sent');
            log(`Email status: ${data.data.status}`, 'blue');
        } catch (error) {
            logTest('Check email notification status', false, error.message);
        }
    }

    // Test 4: Check SMS Notification Status
    if (smsNotifId) {
        try {
            const response = await fetch(`${API_BASE}/api/notify/status/${smsNotifId}`);
            const data = await response.json();
            logTest('Check SMS notification status', response.status === 200 && data.success);
            logTest('SMS notification sent', data.data.status === 'sent');
            log(`SMS status: ${data.data.status}`, 'blue');
        } catch (error) {
            logTest('Check SMS notification status', false, error.message);
        }
    }

    // Test 5: Invalid Email (Missing Parameters)
    try {
        const response = await fetch(`${API_BASE}/api/notify/email`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ to: 'test@example.com' })
        });
        logTest('Email validation (missing params)', response.status === 400);
    } catch (error) {
        logTest('Email validation (missing params)', false, error.message);
    }
}

async function testRegistrationWorkflow() {
    log('\n=== Testing Registration Workflow (Integration) ===', 'cyan');

    // First create an event
    let eventId;
    try {
        const eventData = {
            title: 'Registration Test Event',
            description: 'Event for testing registration',
            date: '2025-08-20',
            location: 'Paris',
            capacity: 50
        };
        const response = await fetch(`${API_BASE}/api/events`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(eventData)
        });
        const data = await response.json();
        eventId = data.data.id;
        log(`Created test event ID: ${eventId}`, 'blue');
    } catch (error) {
        logTest('Create event for registration', false, error.message);
        return;
    }

    // Test registration
    try {
        const registrationData = {
            eventId: eventId,
            name: 'John Doe',
            email: 'john.doe@example.com',
            phone: '+33612345678'
        };
        const response = await fetch(`${API_BASE}/api/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(registrationData)
        });
        const data = await response.json();
        logTest('Register for event', response.status === 201 && data.success);
        logTest('Registration ID generated', data.data.registrationId !== undefined);
        logTest('Event info included', data.data.event !== undefined);
        logTest('Participant info included', data.data.participant !== undefined);
        log(`Registration ID: ${data.data.registrationId}`, 'blue');
        log(`Registered for: ${data.data.event.title}`, 'blue');
    } catch (error) {
        logTest('Register for event', false, error.message);
    }

    // Clean up
    try {
        await fetch(`${API_BASE}/api/events/${eventId}`, { method: 'DELETE' });
        log('Cleaned up test event', 'blue');
    } catch (error) {
        log('Failed to clean up test event', 'yellow');
    }
}

async function runAllTests() {
    log('\n╔════════════════════════════════════════════╗', 'cyan');
    log('║   SOA Event Management - API Test Suite   ║', 'cyan');
    log('╚════════════════════════════════════════════╝', 'cyan');

    await testHealthCheck();
    await testGatewayInfo();
    await testEventsService();
    await testNotificationsService();
    await testRegistrationWorkflow();

    log('\n╔════════════════════════════════════════════╗', 'cyan');
    log('║              Test Summary                  ║', 'cyan');
    log('╚════════════════════════════════════════════╝', 'cyan');
    log(`Total Tests: ${testsPassed + testsFailed}`, 'blue');
    log(`Passed: ${testsPassed}`, 'green');
    log(`Failed: ${testsFailed}`, testsFailed > 0 ? 'red' : 'green');

    if (testsFailed === 0) {
        log('\n🎉 All tests passed!', 'green');
    } else {
        log('\n⚠️  Some tests failed. Please review the output above.', 'yellow');
    }
}

// Run tests
runAllTests().catch(error => {
    log(`\n❌ Test suite failed: ${error.message}`, 'red');
    process.exit(1);
});
