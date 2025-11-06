import React, { useEffect, useState } from 'react';
import Blogs from '../HomeComponent/Blogs';
import Catagory from '../HomeComponent/Catagory';
import CatagoryBlog from '../HomeComponent/CatagoryBlog';


const Home = () => {
    const [blog, setBlogs] = useState([]);
    const [catagories, setcatagory] = useState([]);
    const [catagoryid, setcatagoryid] = useState()

    useEffect(() => {
        fetch("Blog.json")
            .then(res => res.json())
            .then(data => setBlogs(data)
            )
    }, []);

    useEffect(() => {
        fetch("Catagory.json")
            .then(res => res.json())
            .then(data => setcatagory(data)
            )
    }, [])

    const handlecatagoryid = (id) => {
        setcatagoryid(id)

    }

    return (
        <div>

            <div className='grid grid-cols-1  lg:grid-cols-12  lg:w-11/12 mx-auto gap-6 mt-6'>

                <div className='col-span-8  px-4 py-4 lg:order-1 order-2 '>
                    <Blogs blogg={blog} ></Blogs>
                </div>
                <div className='col-span-4  px-3 py-4 lg:order-2 order-1  '>
                    <Catagory catagory={catagories} handlecatagorid={handlecatagoryid}></Catagory>
                    <CatagoryBlog blogg={blog} catid={catagoryid} > </CatagoryBlog>
                </div>
            </div>
        </div>
    );
};

export default Home;