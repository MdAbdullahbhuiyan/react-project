import React from 'react';
import { FaRegEye } from 'react-icons/fa';
import Button from './Button';

const Blogs = ({ blogg }) => {
    return (
        <div className='grid grid-cols-1 gap-6 '>
            {
                blogg.map(blo =>
                    <div className=' grid grid-cols-1 lg:grid-cols-2 gap-6 shadow-2xl px-6 py-6 rounded-xl'>
                        <img className='rounded-md' src={blo.picture} alt="" />
                        <div className='space-y-3 mt-8'>
                            <h1>{blo.title}</h1>
                            <h1>{blo.excerpt}</h1>
                            <h1>{blo.content}</h1>
                            <h1>{blo.author}</h1>
                            <div className='flex-1 lg:flex justify-between gap-12'>
                                <h1>{blo.slug}</h1>
                                <div className='flex items-center gap-2'>
                                    <p>views</p><FaRegEye />
                                    <h1 className=' items-center'> {blo.views}</h1>
                                </div>

                            </div>
                            <div className='flex-1 lg:flex gap-20 items-center justify-between mt-10'><h1>{blo.published_at}</h1>
                                <Button bl={blo} bla={blo}></Button>
                            </div>
                        </div>
                    </div>
                )
            }
        </div>
    );
};

export default Blogs;