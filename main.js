document.addEventListener('DOMContentLoaded', async function() {
    const ctx = document.getElementById('myPieChart').getContext('2d');
   
    //Fetch data for ManufactureConstant
    const response1 = await fetch('http://localhost:4000/api/getManfType');
    const options = await response1.json();  

    const dropdown = document.getElementById('manf');
      dropdown.innerHTML = ''; // Clear the loading message
      
      options.forEach(option => {
        const optionElement = document.createElement('option');
        optionElement.value = option.id;
        optionElement.textContent = option.category;
        dropdown.appendChild(optionElement);
      });

      //Fetch data for ToolConstant
    const response2 = await fetch('http://localhost:4000/api/getToolType');
    const options1 = await response2.json();  

    const dropdown1 = document.getElementById('tl');
      dropdown1.innerHTML = ''; // Clear the loading message
      
      options1.forEach(option => {
        const optionElement = document.createElement('option');
        optionElement.value = option.id;
        optionElement.textContent = option.category;
        dropdown1.appendChild(optionElement);
      });

      document.querySelector('.button').addEventListener('click', async () => {
        const selectedMaintenanceId = dropdown.value;
        const selectedToolCategoryId = dropdown1.value;

        if (!selectedMaintenanceId || !selectedToolCategoryId) {
            alert('Please select options from both dropdowns.');
            return;
        }

        // Make an API call with the selected IDs as parameters
        const response3 = await fetch(`http://localhost:4000/api/getToolGraph?maintenanceId=${selectedMaintenanceId}&toolCategoryId=${selectedToolCategoryId}`);
       const graphData = await response3.json();
   

  
   

    // Assuming the response structure is an array of objects with 'category' and 'amount' keys
    const labels = graphData.map(item => item.toolname);
    const dataValues = graphData.map(item => item.amount);    
    const data = {
        labels: labels,
        datasets: [{
            data: dataValues,
            backgroundColor: [
                '#ADD8E6',
                '#F89880',
                '#FAD5A5',
                '#ACE1AF',
                '#FF5733',
                '#E6B0AA',
                '#D7BDE2'
            ],
            borderWidth: 9,
            hoverOffset: 7
        }]
    };

    const config = {
        type: 'doughnut',
        data: data,
        options: {
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(tooltipItem, data) {
                            let count = data.datasets[0].data[tooltipItem.index];
                            let percentage = ((count / data.datasets[0].data.reduce((a, b) => a + b, 0)) * 100).toFixed(1);                         
                            return `${percentage}%`;
                            
                        }
                        // label: function(context) {
                        //     const data = context.dataset.data;
                        //     const total = data.reduce((a, b) => a + b, 0);
                        //     const currentValue = data[context.dataIndex];
                        //     const percentage = ((currentValue / total) * 100).toFixed(1);
                        //     return `${context.label}: ${percentage}% (${currentValue.toLocaleString()})`;
                        // }
                        // label: function(context) {
                        // const index = context.dataIndex;
                        //         const percentage = perc[index];
                        //         const label = context.label;
                        //         const value = context.dataset.data[index];
                        //         return `${label}: ${percentage}% (${value.toLocaleString()})`;
                        // }

                    }
                }
            },
            maintainAspectRatio: false,
            responsive: true,
        }
    };

    const myPieChart = new Chart(ctx, config);

    // Update card items with fetched data
    const cardItems = {
        'SAM-1002': document.getElementById('SAM-1002'),
        'SAM-1003': document.getElementById('SAM-1003'),
        'DELTA-1201': document.getElementById('DELTA-1201'),
        'SCHE-S210': document.getElementById('SCHE-S210'),
        'DELTA-1200': document.getElementById('DELTA-1200'),
        'SAM-1001': document.getElementById('SAM-1001'),
        'SCHE-1209': document.getElementById('SCHE-1209')
    };
console.log(graphData,"ioioi")
    // graphData.forEach(item => {
    //     console.log(cardItems[item.toolName],"iiiiiiiiiii")
    //     if (cardItems[item.toolName]) {
    //         cardItems[item.toolName].innerHTML += `Rs ${item.amount.toLocaleString()}`;
    //     }
    // });
    console.log('Card Items:', cardItems); // Debugging

    graphData.forEach(item => {
        console.log('Processing item:', item.toolname); // Debugging
        if (cardItems[item.toolname]) {
            cardItems[item.toolname].innerHTML += `Count: ${item.amount.toLocaleString()}`;
        } else {
            console.log(`Tool name "${item.toolname}" not found in cardItems`); // Debugging
        }
    });
});  
});

