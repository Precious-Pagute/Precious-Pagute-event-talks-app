const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Placeholder talk data
const rawTalks = [
    {
        title: "The Future of Generative AI",
        speakers: ["Alice Smith"],
        categories: ["AI", "Innovation"],
        description: "Exploring the next frontier of Large Language Models and their impact on industry."
    },
    {
        title: "Scaling Kubernetes to the Moon",
        speakers: ["Bob Johnson"],
        categories: ["Cloud", "DevOps"],
        description: "A deep dive into massive cluster management and reliability engineering."
    },
    {
        title: "Rust for the Modern Web",
        speakers: ["Charlie Brown"],
        categories: ["Web", "Performance"],
        description: "Why Rust is becoming the preferred choice for high-performance web backends."
    },
    {
        title: "Defending the Perimeter",
        speakers: ["Dana White"],
        categories: ["Security", "Network"],
        description: "Modern strategies for implementing zero-trust architecture in enterprise environments."
    },
    {
        title: "Web3: Hype vs. Reality",
        speakers: ["Eve Green"],
        categories: ["Blockchain", "Web3"],
        description: "Separating truth from fiction in the world of decentralized technologies."
    },
    {
        title: "Mastering TypeScript",
        speakers: ["Frank Miller", "Grace Hopper"],
        categories: ["Web", "TypeScript"],
        description: "Advanced type patterns and architectural best practices for robust applications."
    }
];

// Helper to format time (e.g., 10:00 AM)
function formatTime(minutesSinceMidnight) {
    const hours = Math.floor(minutesSinceMidnight / 60);
    const minutes = minutesSinceMidnight % 60;
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    const displayMinutes = minutes.toString().padStart(2, '0');
    return `${displayHours}:${displayMinutes} ${ampm}`;
}

function getSchedule() {
    let currentTime = 10 * 60; // 10:00 AM in minutes
    const talkDuration = 60;
    const transition = 10;
    const lunchDuration = 60;
    const schedule = [];

    for (let i = 0; i < rawTalks.length; i++) {
        const startTime = currentTime;
        const endTime = startTime + talkDuration;
        
        schedule.push({
            type: 'talk',
            startTime: formatTime(startTime),
            endTime: formatTime(endTime),
            ...rawTalks[i]
        });

        currentTime = endTime + transition;

        // Insert lunch after the 3rd talk (index 2)
        if (i === 2) {
            const lunchStart = endTime; // Lunch starts right after talk 3
            const lunchEnd = lunchStart + lunchDuration;
            schedule.push({
                type: 'break',
                title: 'Lunch Break',
                startTime: formatTime(lunchStart),
                endTime: formatTime(lunchEnd),
                description: 'Enjoy a catered lunch and networking session in the main hall.'
            });
            currentTime = lunchEnd; // Next talk starts after lunch
        }
    }
    return schedule;
}

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/schedule', (req, res) => {
    const categoryQuery = req.query.category ? req.query.category.toLowerCase() : '';
    let schedule = getSchedule();

    if (categoryQuery) {
        schedule = schedule.filter(item => {
            if (item.type === 'break') return true; // Always show breaks
            return item.categories.some(cat => cat.toLowerCase().includes(categoryQuery));
        });
    }

    res.json(schedule);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
