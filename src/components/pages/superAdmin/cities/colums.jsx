import { Button } from "@mui/material";
import LocationCityIcon from '@mui/icons-material/LocationCity';

// export const columns = [
//     {
//         label: "Index",
//         key: "index",
//         renderValue: (_, index) => index + 1

//     },
//     {
//         label: "City",
//         key: "city",
//         renderValue: (row, _) => row.city
//     },
//     {
//         label: "State",
//         key: "state",
//         renderValue: (row, _) => row.state

//     },
//     {
//         label: "Country",
//         key: "country",
//         renderValue: (row, _) => row.country

//     },
//     {
//         label: "Action",
//         key: "action",
//         renderValue: () => (
//             <div style={{ display: 'flex', gap: '20px', justifyContent: "center" }}>
//                 <Button variant="outlined" >Delete</Button>
//                 <Button variant="outlined" >Edit</Button>
//             </div>
//         ),
//     },
// ];


const columns = ({
    handlleOpenDelete,
    handleClickEdit,
    handleSelectCheckBox,
    handleSelectAllCheckBox,
    selectedRow,
    allMatchRow

}) => {
    return [
        {
            label: <input type="checkbox" checked={allMatchRow} onChange={handleSelectAllCheckBox} />,
            key: "chekbox",
            // renderValue: (_, index) => (index + 1) * 100
            renderValue: (row, _) => <input type="checkBox" checked={selectedRow.includes(row._id)} onChange={() => handleSelectCheckBox(row)} />
        },
        {
            label: "Index",
            key: "index",
            // renderValue: (_, index) => (index + 1) * 100
            renderValue: (_, index) => index + 1
        },
        {
            label: "City",
            key: "city",
            renderValue: (row, _) => row?.city
        },
        {
            label: "State",
            key: "state",
            renderValue: (row, _) => row.state
        },
        {
            label: "Country",
            key: "country",
            renderValue: (row, _) => row.country

        },
        {
            label: "Action",
            key: "action",
            renderValue: (row) => {
                return <div style={{ display: 'flex', gap: '20px', justifyContent: "center" }}>
                    <Button variant="outlined" disabled={allMatchRow} onClick={() => handlleOpenDelete(row._id)} >Delete</Button>
                    <Button variant="outlined" onClick={() => handleClickEdit(row._id)}>Edit</Button>
                </div>;
            },
        },

    ];
}


export default columns