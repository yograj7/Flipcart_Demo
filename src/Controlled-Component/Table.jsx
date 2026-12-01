export function Table(props){
    return(
        <div className='container-fluid'>
            <table className=' table table-hover table-striped m-3 p-1'>
                <thead>
                    <tr>
                        {
                            Object.keys(props.data[0]).map(key => <th key={key}>{key}</th>)
                        }
                        <th>Available</th>
                        <th>Actions</th>
                        
                    </tr>
                </thead>
                <tbody>

                    {
                        props.data.map((item,index) => <tr key={index}>{
                            Object.values(item).map(value => <td key={value}>{value}</td>)
                        }
                        <td>
                            {item.Available ? (<span className="badge p-2 bg-success">Yes</span>)
                             : (<span className="badge p-2 bg-danger">No</span>
                         )}
                        </td>

                        <td><button className=" btn btn-warning bi bi-pen-fill"> </button> <button className="btn btn-danger bi bi-trash-fill"> </button></td>
                        </tr>
                        )
                    }
                </tbody>
            </table>
        </div>
    );    
}