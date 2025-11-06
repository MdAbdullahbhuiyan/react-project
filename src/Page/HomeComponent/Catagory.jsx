import React from 'react';

const Catagory = ({ catagory, handlecatagorid }) => {
    return (
        <div>
            <div className='grid grid-cols-1 items-center  lg:grid-cols-2 gap-2  text-xs'>
                {
                    catagory.map(cat =>
                        <div>

                            <h1 onClick={() => handlecatagorid(cat.id)} className='flex-1 r justify-center cursor-pointer px-2 py-2 rounded-md shadow-2xl bg-amber-100 text-center'>{cat.name}</h1>

                        </div>

                    )
                }
            </div>
        </div>
    );
};

export default Catagory;