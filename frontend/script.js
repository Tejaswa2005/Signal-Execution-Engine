let provider;
let signer;
let userAddress;

async function connectWallet() {
    if (window.ethereum) {
        provider = new ethers.providers.Web3Provider(window.ethereum);
        await provider.send("eth_requestAccounts", []);
        signer = provider.getSigner();
        userAddress = await signer.getAddress();

        document.getElementById("wallet").innerText =
            userAddress.slice(0, 6) + "..." + userAddress.slice(-4);
    } else {
        alert("Install MetaMask");
    }
}

document.getElementById("wallet").onclick = connectWallet;

async function analyze() {

    const inputs = document.querySelectorAll(".news-input");

    let news = [];
    inputs.forEach(input => {
        if (input.value.trim() !== "") {
            news.push(input.value.trim());
        }
    });

    const loading = document.getElementById("loading");

    loading.classList.remove("hidden");

    loading.innerText = "🧠 Analyzing signals...";
    await delay(500);

    loading.innerText = "📊 Evaluating sentiment...";
    await delay(500);

    loading.innerText = "🏦 Fetching live markets...";
    await delay(500);

    loading.innerText = "⚡ Preparing execution...";
    await delay(500);

    const res = await fetch("/analyze", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({news})
    });

    const data = await res.json();

    loading.classList.add("hidden");

    const decisionBox = document.getElementById("decision-box");

    decisionBox.innerText = data.ai.decision;

    decisionBox.classList.remove("border-green-400", "border-red-400", "border-yellow-400");

    if (data.ai.decision === "YES") {
        decisionBox.classList.add("border-green-400");
    } else if (data.ai.decision === "NO") {
        decisionBox.classList.add("border-red-400");
    } else {
        decisionBox.classList.add("border-yellow-400");
    }

    document.getElementById("confidence-text").innerText =
        "Confidence: " + data.ai.confidence;

    document.getElementById("reason").innerText =
        data.ai.reason;

    document.getElementById("confidence-bar").style.width =
        (data.ai.confidence * 100) + "%";

    document.getElementById("market").innerHTML =
        `🏦 ${data.market.name} <br> YES Price: ${data.market.yes_price}`;

    document.getElementById("amount").innerText =
        "Trade Size: $" + data.trade.amount;

    document.getElementById("tx").innerText =
        "TX: " + data.trade.tx_hash;

    animateTrace();

    if (signer) {
        try {
            const tx = await signer.sendTransaction({
                to: userAddress,
                value: ethers.utils.parseEther("0.000005")
            });

            document.getElementById("tx").innerText =
                "TX: " + tx.hash;
        } catch (e) {
            document.getElementById("tx").innerText =
                "TX: Simulation Mode";
        }
    }
}

function addNewsInput() {
    const container = document.getElementById("news-container");

    const textarea = document.createElement("textarea");

    textarea.className = "news-input p-3 text-black rounded";
    textarea.placeholder = "Enter additional signal...";

    container.appendChild(textarea);
}

function animateTrace() {
    const dots = document.querySelectorAll(".rounded-full");

    dots.forEach((dot, i) => {
        setTimeout(() => {
            dot.classList.remove("bg-gray-500");
            dot.classList.add("bg-green-400");
        }, i * 400);
    });
}

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function loadLiveData() {
    try {
        const res = await fetch(
            "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd"
        );

        const data = await res.json();

        const btc = data.bitcoin.usd;
        const eth = data.ethereum.usd;

        document.getElementById("market").innerHTML =
            `📡 Live Market: BTC <span class="text-green-400">$${btc}</span> | ETH <span class="text-blue-400">$${eth}</span>`;
    } catch (e) {}
}

setInterval(loadLiveData, 10000);
loadLiveData();

window.onload = () => {

    const firstInput = document.querySelector(".news-input");

    firstInput.value = "Bitcoin bullish momentum after ETF inflows";

    document.getElementById("decision-box").innerText = "WAITING";
    document.getElementById("confidence-text").innerText = "Awaiting signals...";
    document.getElementById("reason").innerText = "Provide inputs to generate trading signals.";

    loadLiveData();
};