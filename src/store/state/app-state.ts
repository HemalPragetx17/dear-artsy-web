export interface IApplicationState {
    UserData: IAuthState;
    GeneralData: IGeneralState;
}

export interface IAuthState {
    token: string;
    id: string;
    email: string;
    phone_number: string;
    country_code: string;
    role: string;
    first_name: string;
    last_name: string;
    address_line1: string;
    address_line2: string;
    country: string;
    province: string;
    city: string;
    countryId: number | null;
    provinceId: number | null;
    cityId: number | null;
    zip: string;
    currency: string;
    currencySymbol: string;
}


export interface IGeneralState {
    showLoader?: boolean;
}