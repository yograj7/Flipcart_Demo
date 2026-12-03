import { BrowserRouter, Route, Routes } from "react-router-dom";
import { FakestoreHome } from "./fakestore-home";
import { FakestoreProducts } from "./fakestore-products";
import { FakestoreDetails } from "./fakestore-details";

export function FakestoreIndex(){
    return(
    <>
    <BrowserRouter>
    <header>
        <div className=" d-flex gap-5 justify-content-around  bg-black text-white p-4">
        <div className=" d-flex gap-2 fst-italic fw-bold fs-5">
            <span className="bi bi-bag-fill "></span>
            <span>FakeStore</span>
        </div>
        <div className=" input-group w-25">
            <input type="text" className=" form-control" placeholder=" Search here..." />
            <button className="btn btn-warning bi bi-search"></button>
        </div>
        <div>
            <button className="btn btn-warning bi bi-cart4 position-relative">
                <div className=" badge rounded-circle bg-danger position-absolute">0</div>
            </button>
        </div>
    </div>
    </header>

    <section>
        <Routes>
            <Route path="/" element={<FakestoreHome />} />
            <Route path="products/:category" element={<FakestoreProducts/>}/>
            <Route path="details/:id" element={<FakestoreDetails/>}/>
        </Routes>
    </section>
    </BrowserRouter>
    </>);
}