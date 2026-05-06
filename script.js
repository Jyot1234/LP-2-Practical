
const data = [
    { name: "Men's T-Shirt", price: "Rs.600", category: ["clothing", "all"] , desc: "This is a plain T-Shirt for men."},
    { name: "Children's T-Shirt", price: "Rs.500", category: ["clothing", "all"], desc: "This is a plain T-Shirt for teenagers."},
    { name: "Ladies' T-Shirt", price: "Rs.650", category: ["clothing", "all"], desc: "This is a plain T-Shirt for women."},
    { name: "Samsung Phone", price: "Rs.20,000", category: ["electronics", "all"], desc: "Model : A-15 and Colour : Black"},
    { name: "Apple Phone", price: "Rs.70,000", category: ["electronics", "all"], desc: "Model : iPhone15 and Colour : White"},
    { name: "HP Laptop", price: "Rs.50,000", category: ["electronics", "all"], desc: "Model : Pavilion and Colour : White"},
    { name: "Whole Grain", price: "Rs.70", category: ["groceries", "all"], desc: "1kg of Whole Wheat Grains by 'Best Grain'"},
    { name: "Rice", price: "Rs.50", category: ["groceries", "all"], desc: "1kg of Kolam Rice by Local Marts"},
    { name: "Sugar", price: "Rs.65", category: ["groceries", "all"], desc: "1kg of Sugar by Tata & Co."},
    { name: "Suit Tie", price: "Rs.350", category: ["accessories", "all"], desc: "Stylish tie for any formal occasion."},
    { name: "Watch", price: "Rs.650", category: ["accessories", "all"], desc: "Fastrack Watch to pair with any outfit."},
    { name: "Bracelet", price: "Rs.850", category: ["accessories", "all"], desc: "Mesmerising bracelet for women for any occasion."}
]

document.addEventListener('DOMContentLoaded', () => {
    document.querySelector('select').addEventListener('click', (event) => {
        const choice = document.querySelector('select').value;
        displayData(choice);
        event.preventDefault();
    });
});

function displayData(choice) {
    let disp = document.querySelector('#dis');
    let line = `<div class="row">`;
    let i = 0;
    data.forEach(d => {
        if (d.category.includes(choice)) {
            if (i % 3 == 0) {
                line += `</div> 
                        <br>
                        <div class="row">`;
            }
            console.log(`${d.name} + ${d.category} + ${d.price}`);
            line += `<div class="card col-3" style="margin: 2em;">
                        <div class="card-img"> <img src="" alt="Categories : ${d.category}"> </div>
                        <div class="card-header"><h5>${d.name}</h5></div>
                        <div class="card-text">
                            <p><strong>Price : </strong>${d.desc}</p> 
                            <p><strong>Description : </strong>${d.desc}</p>    
                        </div>
                    </div>`;
            i += 1;
        }
    });
    if (line.length > 0) {
        disp.innerHTML = line;
    }
    else {
        disp.innerHTML = `<h3>Error 404! (Not Found)</h3>`;
    }
}

displayData("null");
