let trades = JSON.parse(localStorage.getItem("trades")) || [];
let chart;

function saveTrade(){

    let index = document.getElementById("editIndex").value;

    let date = document.getElementById("date").value;
    let type = document.getElementById("type").value;
    let symbol = document.getElementById("symbol").value;
    let entry = +document.getElementById("entry").value;
    let exit = +document.getElementById("exit").value;
    let qty = +document.getElementById("qty").value;

    let pnl;

    if(type === "BUY"){
        pnl = (exit - entry) * qty;
    } else {
        pnl = (entry - exit) * qty;
    }

    let trade = {date, type, symbol, pnl};

    if(index === ""){
        trades.push(trade);
    } else {
        trades[index] = trade;
        document.getElementById("editIndex").value = "";
    }

    localStorage.setItem("trades", JSON.stringify(trades));

    render();
}

function editTrade(i){
    let t = trades[i];

    document.getElementById("editIndex").value = i;
    document.getElementById("date").value = t.date;
    document.getElementById("type").value = t.type;
    document.getElementById("symbol").value = t.symbol;
}

function deleteTrade(i){
    trades.splice(i,1);
    localStorage.setItem("trades", JSON.stringify(trades));
    render();
}

function render(){

    let table = document.getElementById("table");
    table.innerHTML = "";

    let wins = 0;
    let losses = 0;

    trades.forEach((t,i)=>{

        if(t.pnl >= 0) wins++;
        else losses++;

        table.innerHTML += `
        <tr>
            <td>${t.date}</td>
            <td>${t.type}</td>
            <td>${t.symbol}</td>
            <td class="${t.pnl>=0?'profit':'loss'}">${t.pnl.toFixed(2)}</td>
            <td>
                <button onclick="editTrade(${i})">Edit</button>
                <button onclick="deleteTrade(${i})">Delete</button>
            </td>
        </tr>`;
    });

    drawChart(wins, losses);
}

function drawChart(wins, losses){

    if(chart) chart.destroy();

    const centerText = {
        id: 'centerText',
        beforeDraw(chart) {
            let {width, height} = chart;
            let ctx = chart.ctx;

            ctx.save();

            ctx.font = "bold 16px Arial";
            ctx.fillStyle = "white";
            ctx.textAlign = "center";

            ctx.fillText("Total Trades", width/2, height/2 - 10);

            ctx.font = "bold 22px Arial";
            ctx.fillText(trades.length, width/2, height/2 + 15);

            ctx.restore();
        }
    };

    chart = new Chart(document.getElementById("pieChart"), {
        type: 'doughnut',
        data: {
            labels: ['Win', 'Loss'],
            datasets: [{
                data: [wins, losses],
                backgroundColor: ['#22c55e', '#ef4444']
            }]
        },
        options: {
            cutout: '85%' // 🔥 THIN RING like your image
        },
        plugins: [centerText]
    });
}

render();