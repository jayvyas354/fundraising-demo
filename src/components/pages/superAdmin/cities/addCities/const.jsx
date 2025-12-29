
import * as yup from "yup";


export const citiesSchema = yup.object({
    city: yup.string().required("cities is Rq"),
    state: yup.string().required("state is rq"),
    country: yup.string().required("country is rq")
})

