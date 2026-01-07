function formatRupiah(angka) {
    return angka.toLocaleString("id-ID");
}

let expenses = [];

function addExpense() {
    const income = Number(document.getElementById("income").value);
    const category = document.getElementById("category").value;
    const expense = Number(document.getElementById("expense").value);

    if (!income || !category || !expense) {
        alert("Isi semua data dulu ya!");
        return;
    }

    expenses.push({ category, expense });

    let totalExpense = 0;
    let maxCategory = "";
    let maxValue = 0;

    const expenseList = document.getElementById("expenseList");
    expenseList.innerHTML = "";

    expenses.forEach((item, index) => {
        totalExpense += item.expense;

        if (item.expense > maxValue) {
            maxValue = item.expense;
            maxCategory = item.category;
        }

        expenseList.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.category}</td>
                <td>Rp${formatRupiah(item.expense)}</td>
            </tr>
        `;
    });

    const balance = income - totalExpense;

    document.getElementById("summary").innerHTML =
        `Total Pengeluaran: Rp${formatRupiah(totalExpense)}<br>
         Sisa Saldo: Rp${formatRupiah(balance)}`;

    if (totalExpense > income * 0.7) {
        document.getElementById("suggestion").innerHTML =
            `⚠️ Pengeluaran terbesar ada pada kategori <b>${maxCategory}</b>.
             Disarankan untuk mengurangi pengeluaran pada kategori tersebut.`;
    } else {
        document.getElementById("suggestion").innerHTML =
            "✅ Pengeluaran masih dalam batas aman.";
    }
}
