import React, { useEffect } from 'react';
import {useDispatch,useSelector} from 'react-redux'
import {deleteApi,getApi} from '../features/apiSlice'
import { Link } from 'react-router-dom';

const Data = () => {
   const dispatch=useDispatch();
   const {data,isLoading,error}=useSelector((state)=>state.api)

   const mode=useSelector((state)=>state.mode)
   useEffect(()=>{
    dispatch(getApi())
   },[dispatch])

   if(isLoading)
   {
    <div className='vh-100 d-flex align-item-center justify-content-center'>
        <div class="spinner-border text-danger" role="status">
  <span class="visually-hidden">Loading...</span>
</div>
    </div>
   }

   return(
    <>
    {error && (
        <div style={{color:"red",marginTop:"10px"}}>
        <strong>Error...</strong>{error}
        </div>
    )
    }
    <table className={`table table-${mode ?"dark":"light"}`}>
        <thead>
            <tr className='text-center'>
                <th>Id</th>
                <th>Name</th>
                <th>Age</th>
                <th>Email</th>
                <th>Modification</th>
            </tr>
        </thead>
        <tbody>
            {
                data.map((e,i,a)=>{
                    return(
                        <tr key={e.id} className='text-center'>
                            <td>{e.id}</td>
                            <td>{e.name}</td>
                            <td>{e.age}</td>
                            <td>{e.email}</td>
                            <td><button onClick={()=>dispatch(deleteApi(e.id)) } className='btn btn-danger'>Delete</button></td>
                            <td>
  <Link
    to={`/edit/${e.id}`}
    className="btn btn-success"
    style={{ textDecoration: "none", color: "white" }}
  >
    Update
  </Link>
</td>

                        </tr>
                    )

                })
            }
        </tbody>
    </table>
    </>
   )

}

export default Data;
