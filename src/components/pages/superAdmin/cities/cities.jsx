import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import { Box, Button, Modal, Typography } from '@mui/material';
import axios from 'axios';
import { useCallback, useContext, useEffect, useMemo, useState } from 'react';
import CustomTable from '../../table/table';
import './cities.css';
import columns from './colums';
import AddEditCities from './addCities/addEditCities ';
import { localhost } from '../../../../localhost';
import useGetMeUser from '../../../hooks/getMeUser';
import { GlobleContext } from '../../../../globleContext';


const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    bgcolor: 'background.paper',
    boxShadow: 24,
    p: 4,
};

const Cities = () => {
    const [open, setOpen] = useState(false);
    const [rowData, setRowData] = useState([])
    const [openConform, setOpenConform] = useState(false)
    const [isEdit, setIsEdit] = useState(false)
    const [editData, setEditData] = useState({})
    const [searchData, setSearchData] = useState("")
    const [cloneData, setClondta] = useState([])
    const [selectedRow, setSelectedRow] = useState([])
    const handleClickOpen = () => setOpen(true);
    const { token } = useContext(GlobleContext)
    const [currentPageValue, setCurrentPageValue] = useState(5)
    const [startRowData, setStartRowData] = useState(0)
    const [btnValue, setBtnValue] = useState([5, 10, 25, 50, 100])

    const handleClose = () => {
        setOpen(false)
        setIsEdit(false)
        setEditData({})
    }
    const getAllCityData = async () => {
        try {
            const res = await axios.get(`http://localhost:9000/api/city/v2`)
            setRowData(res.data.data)
            setClondta(res.data.data)
        } catch (error) {
        }
    }
    const handlleOpenDelete = (rowId) => {
        setOpenConform(true)
        // setDeleteRowId(rowId)
        setSelectedRow([rowId])
    }
    // const handleDeleteData = async () => {
    //     try {
    //         const res = await axios.delete(`${localhost}city/v2/${selectedRow}`, {
    //             headers: {
    //                 'Authorization': `Bearer ${token}`
    //             }
    //         })
    //         getAllCityData()
    //         setOpenConform(false)
    //     } catch (error) {
    //         console.error(error)
    //     }
    // }

    const handleDeleteData = async () => {
        debugger
        try {
            const dataDelete = selectedRow?.map((rowId) =>
                axios.delete(`${localhost}city/v2/${rowId}`, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                })
            )
            debugger
            Promise.all(dataDelete)
            console.log("🚀 ~ handleDeleteData ~ dataDelete:", dataDelete)
            getAllCityData()
            setOpenConform(false)
        } catch (error) {
            console.error(error)
        }
    }

    // const data = selectedRow?.forEach((item) =>
    //     Promise.all([item])
    //         .then(async ([res]) => {
    //             const respons = await axios.delete(`${localhost}city/v2/${item}`, {
    //                 headers: {
    //                     'Authorization': `Bearer ${token}`
    //                 }
    //             })
    //             getAllCityData()
    //         })
    // )
    const handleClickEdit = (editId) => {
        setOpen(true)
        setIsEdit(true)
        const findEditData = rowData?.find((item) => item._id === editId)
        setEditData(findEditData)
    }
    const handlOnchangeInput = (e) => {
        setSearchData(e.target.value)
        setRowData(cloneData)
    }
    const handleSearch = useMemo(() => {
        let cloneData = [...rowData];
        const ans = cloneData?.filter((item) => item.city.includes(searchData))
        cloneData = ans;
        setRowData(cloneData)
    }, [searchData])

    const allMatchRow = selectedRow.length === rowData.length
    const handleSelectAllCheckBox = () => {
        if (!allMatchRow) {
            const allselect = rowData?.map((item) => item._id)
            setSelectedRow(allselect)
        }
        else {
            setSelectedRow([])
        }
    }

    // Promise.all([selectedRows])
    //     .then(async () => {

    //     })
    //     .catch((error) => {
    //     })
    const handleSelectCheckBox = (row) => {
        const rowId = row._id;
        if (!selectedRow?.includes(rowId)) {
            setSelectedRow((prev) => ([...prev, rowId]))
        }
        else {
            setSelectedRow(selectedRow.filter((item) => item !== rowId))
        }
    }

    const handleChangrow = (event) => {
        setCurrentPageValue(event.target.value)
        setRowData(cloneData)
    }
    const handlePagination = useMemo(() => {
        const data = rowData?.slice(startRowData, currentPageValue)
        setRowData(data)
    }, [cloneData, currentPageValue])

    // const handlePageChange = (event) => {
    //     console.log("🚀 ~ handlePageChange ~ event:", event)

    // }



    // const handlePagination = useMemo(() => {
    //     const data = rowData?.slice(startRowData, currentPageValue)
    //     // console.log("🚀 ~ Cities ~ data:", data)
    //     setRowData(data)
    // }, [currentPageValue])   

    // useEffect(() => {
    //     const data = rowData?.slice(startRowData, currentPageValue)

    // }, [])



    useEffect(() => {
        getAllCityData()
    }, [])

    useEffect(() => {
        const rows = rowData?.slice(startRowData, currentPageValue)
        setRowData(rows)
    }, [cloneData])


    return (
        <>
            <div className="main-wrapper">
                <div className="cities-container">
                    <div className="citites-header">
                        <div className="total-cities">
                            <h1>Total {rowData.length} Cities</h1>
                            <Button variant="outlined" startIcon={<DeleteIcon />} disabled={!allMatchRow} onClick={() => setOpenConform(true)}>Delete All</Button>
                            <input type="text" placeholder='Search cities' value={searchData} onChange={handlOnchangeInput} />
                            <Button variant="outlined" startIcon={<AddIcon />} onClick={handleClickOpen}>CITIES</Button>
                        </div>
                    </div>
                </div>
                <CustomTable colums={columns({
                    handlleOpenDelete,
                    handleClickEdit,
                    handleSelectCheckBox,
                    handleSelectAllCheckBox,
                    selectedRow,
                    allMatchRow
                })} rows={rowData} />

                <div className="pagination-wraper">
                    <div className="pagination">
                        {/* <button value={'<'} onClick={handlePageChange}>{'<'}</button> */}
                        {btnValue?.map((value) => {
                            return <button value={value} onClick={handleChangrow}>{value}</button>
                        })}
                        {/* <button value={'>'} onClick={    handlePageChange}>{'>'}</button> */}
                    </div>
                </div>




            </div >

            {
                open ? <AddEditCities
                    open={open}
                    handleClose={handleClose}
                    getAllCityData={getAllCityData}
                    isEdit={isEdit}
                    editData={editData}
                /> : ""
            }

            {
                openConform ?
                    <div className="">
                        <Modal
                            open={openConform}
                            onClose={() => setOpenConform(false)}
                        >
                            <Box className="custom-modal" sx={style}>
                                <Typography id="modal-modal-title" variant="h6" component="h2" sx={{ textAlign: "center" }}>
                                    Conform This Filed Delet ... ?
                                </Typography>
                                <Box sx={{ display: 'flex', justifyContent: "center", gap: '10px', marginTop: '10px' }}>
                                    <Button variant="outlined" onClick={handleDeleteData}>
                                        Confirm
                                    </Button>
                                    <Button variant="outlined" onClick={() => setOpenConform(false)}>
                                        Cancel
                                    </Button>
                                </Box>
                            </Box>
                        </Modal>
                    </div>
                    : ""
            }
        </>




    )
}

export default Cities