#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up eBay Search Test Automation Project...\n');

// Check if Node.js is installed
try {
    const nodeVersion = execSync('node --version', { encoding: 'utf8' });
    console.log(`✅ Node.js version: ${nodeVersion.trim()}`);
} catch (error) {
    console.error('❌ Node.js is not installed. Please install Node.js version 16 or higher.');
    process.exit(1);
}

// Check if npm is installed
try {
    const npmVersion = execSync('npm --version', { encoding: 'utf8' });
    console.log(`✅ npm version: ${npmVersion.trim()}`);
} catch (error) {
    console.error('❌ npm is not installed. Please install npm.');
    process.exit(1);
}

// Create necessary directories
const directories = ['screenshots', 'test-results'];
directories.forEach(dir => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
        console.log(`✅ Created directory: ${dir}`);
    }
});

// Install dependencies
console.log('\n📦 Installing dependencies...');
try {
    execSync('npm install', { stdio: 'inherit' });
    console.log('✅ Dependencies installed successfully');
} catch (error) {
    console.error('❌ Failed to install dependencies');
    process.exit(1);
}

// Install Playwright browsers
console.log('\n🌐 Installing Playwright browsers...');
try {
    execSync('npx playwright install', { stdio: 'inherit' });
    console.log('✅ Playwright browsers installed successfully');
} catch (error) {
    console.error('❌ Failed to install Playwright browsers');
    process.exit(1);
}

// Verify TypeScript compilation
console.log('\n🔧 Verifying TypeScript compilation...');
try {
    execSync('npx tsc --noEmit', { stdio: 'inherit' });
    console.log('✅ TypeScript compilation successful');
} catch (error) {
    console.error('❌ TypeScript compilation failed');
    process.exit(1);
}

console.log('\n🎉 Setup completed successfully!');
console.log('\n📋 Next steps:');
console.log('1. Run tests: npm test');
console.log('2. Run tests in headed mode: npm run test:headed');
console.log('3. Run tests with UI: npm run test:ui');
console.log('4. View test reports: npm run report');
console.log('\n📖 For more information, see README.md');
