# Quick Fix Guide - Event Creation Issue

## Problem
Unable to create events through the web interface.

## Possible Causes & Solutions

### 1. **Browser Console Errors**
**Check:**
- Open browser Developer Tools (F12)
- Go to Console tab
- Look for errors when clicking "Create Event"

**Common Issues:**
- CORS errors
- Network errors
- JavaScript errors

### 2. **Services Not Running**
**Check:**
```bash
# Test health
curl http://localhost:3000/health

# Or in PowerShell
Invoke-RestMethod -Uri "http://localhost:3000/health"
```

**Fix:**
If services are down, restart them:
```bash
start-all.bat
```

### 3. **Test Event Creation Directly**

**Using PowerShell:**
```powershell
$body = @{
    title = "Test Event"
    description = "Testing"
    date = "2025-06-01"
    location = "Paris"
    capacity = 100
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/events" -Method POST -ContentType "application/json" -Body $body
```

**Using the Debug Page:**
1. Open `debug.html` in your browser
2. Click "Create Test Event"
3. Check the console log for errors

### 4. **Check Network Tab**
1. Open Developer Tools (F12)
2. Go to Network tab
3. Try to create an event
4. Look for the POST request to `/api/events`
5. Check:
   - Request status (should be 201)
   - Request headers
   - Response data

### 5. **Common Fixes**

**If you see "Failed to fetch":**
- Services might not be running
- Check `http://localhost:3000` is accessible
- Restart services with `start-all.bat`

**If you see CORS errors:**
- This shouldn't happen (CORS is enabled)
- Try opening the HTML file via a local server instead of file://

**If form doesn't submit:**
- Check browser console for JavaScript errors
- Make sure all required fields are filled
- Try the debug.html page instead

### 6. **Alternative: Use Test Interface**

If the main interface has issues, use the simpler test interface:
```
test-interface.html
```

This has a more basic form that might work better.

### 7. **Manual Test**

Create an event manually to verify the API works:

```javascript
// Open browser console on index.html or debug.html
// Paste this code:

fetch('http://localhost:3000/api/events', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
        title: "Manual Test Event",
        description: "Created from console",
        date: "2025-06-01",
        location: "Paris",
        capacity: 100
    })
})
.then(r => r.json())
.then(d => console.log('Success:', d))
.catch(e => console.error('Error:', e));
```

## Quick Diagnostic Steps

1. **Open debug.html** (already created for you)
2. **Click "Check Services Health"** - Should show all OK
3. **Click "Create Test Event"** - Should create an event
4. **Check Console Log** - Shows detailed error messages

## Files to Use

- `debug.html` - Comprehensive debugging tool ✅ RECOMMENDED
- `index.html` - Main professional interface
- `test-interface.html` - Simple testing interface

## Still Not Working?

If none of the above works:

1. Check the Events Service terminal for errors
2. Check the API Gateway terminal for errors
3. Make sure ports 3000, 3001, 3002 are not blocked
4. Try restarting all services:
   ```bash
   # Stop all (Ctrl+C in each terminal)
   # Then restart
   start-all.bat
   ```

## Contact Info

If you're still having issues, check:
- Browser: Chrome/Edge/Firefox (latest version)
- Node.js: v18+ required for fetch API
- Firewall: Allow localhost connections
