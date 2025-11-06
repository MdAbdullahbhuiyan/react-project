import React from 'react';
import { FaRegEye } from 'react-icons/fa';

const Button = ({ bl }) => {

    return (
        <div>
            <div>
                <div >{/* You can open the modal using document.getElementById('ID').showModal() method */}
                    <button className="btn " onClick={() => document.getElementById(`modal_${bl.id}`).showModal()}>View More</button>
                    <dialog id={`modal_${bl.id}`} className="modal">
                        <div className="modal-box max-w-6xl h-fit ">
                            <form method="dialog">
                                {/* if there is a button in form, it will close the modal */}
                                <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
                            </form>
                            <div className=' grid-cols-2 gap-6 shadow-2xl px-6 py-6 rounded-xl'>
                                <img className='rounded-md w-30 ' src={bl.picture} alt="" />
                                <div className='space-y-3 mt-8'>
                                    <h1>{bl.title}</h1>
                                    <h1>{bl.excerpt}</h1>
                                    <h1>{bl.content}</h1>
                                    <h1>{bl.author}</h1>
                                    <div className='flex justify-between gap-12'>
                                        <h1>{bl.slug}</h1>
                                        <div className='flex items-center gap-2'>
                                            <p>views</p><FaRegEye />
                                            <h1 className=' items-center'> {bl.views}</h1>
                                        </div>

                                    </div>

                                </div>
                            </div>
                        </div>
                    </dialog>
                </div>
            </div>
        </div>
    );
};

export default Button;