import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { IAuthState } from "../state/app-state";

const initialState: IAuthState = {
    id: "",
    email: "",
    phone_number: "",
    country_code: "",
    role: "",
    token: "",
    first_name: "",
    last_name: "",
    address_line1: '',
    address_line2: '',
    country: '',
    province: '',
    city: '',
    countryId: null,
    provinceId: null,
    cityId: null,
    zip: '',
    currency: '',
    currencySymbol: '',
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        adminLogin: (state: IAuthState, action: PayloadAction<any>) => {
            console.log("🚀 ~ action.payload:", action.payload)
            state.id = action.payload.id ?? "";
            state.email = action.payload.email ?? "";
            state.phone_number = action.payload.phone_number ?? "";
            state.country_code = action.payload.country_code ?? "";
            state.role = action.payload.role ?? "";
            state.token = action.payload.token;
            state.first_name = action.payload.first_name;
            state.last_name = action.payload.last_name;
            state.address_line1 = action.payload.address_line1;
            state.address_line2 = action.payload.address_line2;
            state.country = action.payload.country;
            state.province = action.payload.province;
            state.city = action.payload.city;
            state.countryId = action.payload.countryId;
            state.provinceId = action.payload.provinceId;
            state.cityId = action.payload.cityId;
            state.zip = action.payload.zip;
            state.currency = action.payload.currency;
            state.currencySymbol = action.payload.currencySymbol;
        },
        adminLogout: () => initialState,
    },
});

export const { adminLogin, adminLogout } =
    authSlice.actions;

export default authSlice.reducer;