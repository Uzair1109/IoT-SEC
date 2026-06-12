// Data model configuration array 
let deviceNodes = [
    { id: 1, label: "Core Firewall Router", location: "Rack-01", targetIP: "10.0.0.1", status: "secure" },
    { id: 2, label: "IoT Environmental Sensor", location: "Lab-Zone A", targetIP: "10.0.2.45", status: "secure" },
    { id: 3, label: "IP Security Camera v4", location: "Main Entry Gate", targetIP: "10.0.2.99", status: "secure" },
    { id: 4, label: "Biometric Access Reader", location: "Server Room Vault", targetIP: "10.0.5.12", status: "secure" }
];

// Function to update layout interfaces dynamically matching current data state
function syncUIPanel() {
    const streamContainer = document.getElementById("log-stream-container");
    streamContainer.innerHTML = ""; 

    let threatTally = 0;

    deviceNodes.forEach(node => {
        const isBreached = node.status === "critical";
        if (isBreached) threatTally++;

        const nodeElement = document.createElement("div");
        nodeElement.className = `device-node ${isBreached ? 'breached' : ''}`;
        
        nodeElement.innerHTML = `
            <div>
                <div class="node-title">${node.label}</div>
                <div class="node-meta">IP: ${node.targetIP} | Loc: ${node.location}</div>
            </div>
            <span class="status-pill ${isBreached ? 'pill-alert' : 'pill-secure'}">
                ${node.status.toUpperCase()}
            </span>
        `;
        streamContainer.appendChild(nodeElement);
    });

    // Refresh structural tracking numbers inside header panels
    document.getElementById("count-endpoints").textContent = deviceNodes.length;
    
    const anomalyCounter = document.getElementById("count-threats");
    anomalyCounter.textContent = threatTally;
    
    const globalStatusAlert = document.getElementById("global-status");
    if (threatTally > 0) {
        anomalyCounter.className = "card-value text-red";
        globalStatusAlert.textContent = "Intrusion Incident Detected!";
        globalStatusAlert.className = "status-pill pill-alert";
    } else {
        anomalyCounter.className = "card-value text-green";
        globalStatusAlert.textContent = "System Normal";
        globalStatusAlert.className = "status-pill pill-secure";
    }
}

// Function loop simulating hardware sensor traffic adjustments over socket environments
function executeNetworkPulse() {
    // 1. Simulates continuous network traffic speed flow patterns
    const simulatedTraffic = (Math.random() * (8.4 - 1.2) + 1.2).toFixed(1);
    document.getElementById("count-traffic").textContent = `${simulatedTraffic} Gbps`;

    // 2. 10% chance to simulate a random device shifting into a critical or safe state
    if (Math.random() < 0.10) {
        const targetNodeIndex = Math.floor(Math.random() * deviceNodes.length);
        deviceNodes[targetNodeIndex].status = deviceNodes[targetNodeIndex].status === "secure" ? "critical" : "secure";
        syncUIPanel();
    }
}

// Initial engine activation sequence
syncUIPanel();

// Runs simulation update cycles continuously every 2.5 seconds
setInterval(executeNetworkPulse, 2500);