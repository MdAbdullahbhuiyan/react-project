import React from 'react';
import Button from './Button';
import Blogs from './Blogs';
import { FaRegEye } from 'react-icons/fa';

const CatagoryBlog = ({ blogg, catid }) => {
    const filterblogs = catid ? blogg.filter(bloggs => bloggs.category_id == catid) : blogg
    return (
        <div>
            <div>
                {
                    filterblogs.map(blog =>
                        <div className='flex-1 justify-center lg:flex mt-6 gap-2 shadow-2xl  rounded-md'>
                            <img className='w-26 px-4 py-3 rounded-2xl' src={blog.picture} alt="" />
                            <div className='px-4 py-3 '>
                                <h1>{blog.title}</h1>
                                <h1 className='text-xs'>{blog.published_at}</h1>
                                <div >{/* You can open the modal using document.getElementById('ID').showModal() method */}
                                    <button className="btn " onClick={() => document.getElementById(`modal_${blog.id}`).showModal()}>View More</button>
                                    <dialog id={`modal_${blog.id}`} className="modal">
                                        <div className="modal-box  ">
                                            <form method="dialog">
                                                {/* if there is a button in form, it will close the modal */}
                                                <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
                                            </form>
                                            <div className=' grid-cols-2 gap-6 shadow-2xl px-6 py-6 rounded-xl'>
                                                <img className='rounded-md w-30 ' src={blog.picture} alt="" />
                                                <div className='space-y-3 mt-8'>
                                                    <h1>{blog.title}</h1>
                                                    <h1>{blog.excerpt}</h1>
                                                    <h1>{blog.content}</h1>
                                                    <h1>{blog.author}</h1>
                                                    <div className='flex justify-between gap-12'>
                                                        <h1>{blog.slug}</h1>
                                                        <div className='flex items-center gap-2'>
                                                            <p>views</p><FaRegEye />
                                                            <h1 className=' items-center'> {blog.views}</h1>
                                                        </div>

                                                    </div>

                                                </div>
                                            </div>
                                        </div>
                                    </dialog>
                                </div>
                            </div>
                        </div>
                    )
                }
            </div>
        </div>
    );
};

export default CatagoryBlog;