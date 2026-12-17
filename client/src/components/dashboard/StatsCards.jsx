

function StatsCards({stats}){
    const cards = [
        {
            title: "Total Tasks",
            value: stats.total,
            description: "All tasks across projects"
        },
        {
            title: "Completed",
            value: stats.done,
            description: "Successfully completed"
        },
        {
            title: "Pending",
            value: stats.pending,
            description: "Tasks not completed"
        },
        {
            title: "Overdue",
            value: stats.overdue,
            description: "Tasks past their due date"
        }
    ];

    
    return(
        <div className="grid grid-cols-4 gap-5"> 
            {
                cards.map((item,index)=>(
                    <div key={index} className="bg-slate-900 rounded-xl p-5">
                        <p className="text-slate-400 text-sm">{item.title}</p>
                        <h2 className="text-3xl font-bold text-white mt-2">{item.value}</h2>
                        <p className="text-slate-500 text-sm mt-2">{item.description}</p>
                    </div>
                ))
            }
        </div>
    )
}

export default StatsCards;  