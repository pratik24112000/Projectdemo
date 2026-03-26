import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form'
import { postApi } from '../features/apiSlice'
import { data, useNavigate } from 'react-router-dom'

const Form = () => {
    const dispatch = useDispatch();
    const { error, isLoading } = useSelector((state) => state.api)
    const mode = useSelector((state) => state.mode)
    const navigate = useNavigate()

    const { register, handleSubmit, formState: { errors } } = useForm()
    const onSubmit = (data) => {
        dispatch(postApi(data))
        navigate("/data")
    }
    if (isLoading) {
        return (
            <div className="vh-100 d-flex align-items-center justify-content-center">
                <div class="spinner-border text-danger" role="status">
                    <span class="visually-hidden">Loading...</span>
                </div>
            </div>
        )
    }

    return (
        <div className={`d-flex align-items-center justify-content-center bg-${mode?"dark":"white"}`}>
            <form action="" className={`w-50 p-4 shadow bg-${mode ?'light':'light'}rounded`} onSubmit={handleSubmit(onSubmit)}>
                <label htmlFor="">Enter the Name</label>
                <input type="text" {...register("name", { required: "Name is required" })} className='form-control' />
                <p className='text-danger'>{errors.name?.message}</p>
                <label htmlFor="">Enter the Age</label>
                <input type="number" {...register("age", { required: "Age is required", min: { value: 18, message: "Age should be 18 or above" }, max: { value: 50, message: "Age should be 50 or less" } })} className='form-control' />
                <p className='text-danger'>{errors.age?.message}</p>
                <label htmlFor="">Enter the Email</label>
                <input type="email" {...register("email", { required: "Email is required", pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ }, message: "Enter the valid email" })} className='form-control' />
                <p className='text-danger'>{errors.email?.message}</p>
                <br />
                <div className='text-center'>
                    <input type="submit" className='btn btn-success' />
                </div>
            </form>
        </div>
    );
}

export default Form;
