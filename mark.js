let fromsection = document.querySelector('#from');
let fill = document.querySelector('#fill');
let reset = document.getElementById('reset');
let printt = document.getElementById('printbtn');
let two = document.getElementById('two')
fromsection.addEventListener("submit", (event) => {
    event.preventDefault();
    submitfrom();
});

reset.addEventListener("click", () => {
    resetfrom();
});

printt.addEventListener("click", () => {
    window.print();
});

const resetfrom = () => {
    document.getElementById('studentName').value = "";
    document.getElementById('Math').value = "";
    document.getElementById('Science').value = "";
    document.getElementById('Urdu').value = "";
    document.getElementById('English').value = "";
    document.getElementById('Islamiyat').value = "";
    
    fill.innerHTML = "Fill Form To Receive Your Result Sheet";
};

// SUBMIT FORM
const submitfrom = () => {

    const name = document.getElementById('studentName').value;
    const math = Number(document.getElementById('Math').value);
    const sci = Number(document.getElementById('Science').value);
    const urdu = Number(document.getElementById('Urdu').value);
    const eng = Number(document.getElementById('English').value);
    const isl = Number(document.getElementById('Islamiyat').value);

    let totalmarks = math + sci + urdu + eng + isl;
    let averagemarks = totalmarks / 5;
    let percentage = (totalmarks / 500) * 100;
    const status = averagemarks >= 40 ? "PASS" : "FAIL";

    fill.style.display = "block";

    const resultHTML = `
        <h2>Student Name: ${name}</h2>
        <h3>Marks Detail</h3>
        <p>Math: ${math}/100</p>
        <p>Science: ${sci}/100</p>
        <p>Urdu: ${urdu}/100</p>
        <p>English: ${eng}/100</p>
        <p>Islamiyat: ${isl}/100</p>
        <hr>
        <p><strong>Total Marks:</strong> ${totalmarks} / 500</p>
        <p><strong>Average:</strong> ${averagemarks.toFixed(2)}</p>
        <p><strong>Percentage:</strong> ${percentage.toFixed(2)}%</p>
        <h3>Status:
            <span style="color:${averagemarks >= 40 ? 'green' : 'red'}">${status}</span>
        </h3>
    `;

    fill.innerHTML = resultHTML;

    // Save to history
    const resultObj = {
        name,
        math,
        sci,
        urdu,
        eng,
        isl,
        totalmarks,
        percentage,
        status,
        date:new Date().toLocaleString()
    
    };
    savetohistory(resultObj);

    
};

//  SAVE TO HISTORY 
const savetohistory = (resultObj) => {
    let history = JSON.parse(localStorage.getItem("resulthistory")) || [];
    history.push(resultObj);
    localStorage.setItem("resulthistory", JSON.stringify(history));
    showhistory();
};


//  SHOW HISTORY 
const showhistory = () => {
    const historyDiv = document.getElementById("history");
    let history = JSON.parse(localStorage.getItem("resulthistory")) || [];

    if (history.length === 0) {
        historyDiv.innerHTML = `<h2>Result History</h2><p style="margin-top:15px;">No records found</p>`;
        return;
    }
  let html = "<h2>Result History</h2>";

    history.forEach((item, index) => {
        html += `
            <div style="border-bottom:1px solid #ccc; margin-bottom:10px; padding-bottom:10px;">
                <p><strong>${index + 1}. ${item.name}</strong> (${item.date})</p>
                <p>Total Marks: ${item.totalmarks} / 500</p>
                <p>Percentage: ${item.percentage.toFixed(2)}%</p>
                <p>Status: <span style="color:${item.status === 'PASS' ? 'green' : 'red'}">${item.status}</span></p>
                <button onclick="removeHistory(${index})"
                        style="background:red;color:white;border:none;padding:5px 10px;border-radius:5px;cursor:pointer;">
                    Remove
            </div>
        `;
    });


    historyDiv.innerHTML = html;
};
const removeHistory = (index) => {
    let history = JSON.parse(localStorage.getItem("resulthistory")) || [];

    history.splice(index, 1); // remove only ONE row

    localStorage.setItem("resulthistory", JSON.stringify(history));

    showhistory(); // refresh history display
};

// SHOW HISTORY ON PAGE LOAD 
showhistory();
