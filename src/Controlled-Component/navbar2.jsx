export function Navbar2(props){
    return(
        <>
            <nav className="m-2 p-3 d-flex justify-content-between align-items-center text-dark bg-warning-subtle border">
                <div className="d-flex gap-3 fs-3 fw-bold">
                    <span className={props.logo}></span>
                    <span className=" text-danger fst-italic">{props.brandName}</span>
                </div>
                <div>
                    {
                        props.navItems.map(item => <span className="mx-4" key={item}> {item.toUpperCase()} </span>)
                    }
                </div>
                <div>
                    <div className='d-flex input-group'>
                    <input type="text" className='form-control' />
                    <span className=' bi bi-search bg-warning text-black p-2'></span>
                </div>
                </div>
                <div className="d-flex align-items-center  gap-3 text-center">
                    <div className="rounded rounded-circle border-2 bg-white">
                        <span className="bi bi-person p-4 fs-3 text-danger me-2"></span>
                    </div>
                    <span className="fw-bold">{props.userName}</span>    
                </div>
            </nav>
        </>
    );
}