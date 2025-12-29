import React, { useEffect } from 'react'
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

const CustomTable = ({ colums, rows }) => {
    return (
        <TableContainer component={Paper}>
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
                <TableHead>
                    <TableRow >
                        {
                            colums?.map((colum,index) => {
                                return <TableCell key={index}  align='center'>{colum?.label}</TableCell>;
                            })
                        }
                    </TableRow>
                </TableHead>
                <TableBody>
                    {rows?.map((row, idex) => (
                        <TableRow key={idex}>
                            {
                                colums?.map((col, index) => {
                                    return <TableCell key={index}   align='center'>{col?.renderValue ? col.renderValue(row, idex) : ""}</TableCell>
                                })
                            }
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    )
}

export default CustomTable 