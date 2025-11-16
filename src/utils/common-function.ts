import { Pagination } from "@/models/base-type";
import { Digits, PageActions } from "./enums";
import { ORDER_BY_ASC, ORDER_BY_DESC } from "./constant";

export const getBaseURL = (url: string) => {
    return url + "/";
};

export const convertPhoneNumberValue = (phone: string, countryCode: string) => {
    let phoneNumber = phone;
    phoneNumber = phoneNumber.replace(`+${countryCode} `, '');
    phoneNumber = phoneNumber.replace("-", '');
    phoneNumber = phoneNumber.replace(" ", '');
    phoneNumber = phoneNumber.replace("(", '');
    phoneNumber = phoneNumber.replace(")", '');
    return phoneNumber;
}

export const ExcludeCountryCode = (phone: string, countryCode: string): string => {
    if (!phone || !countryCode) return phone;

    // Remove "+" if it exists in the country code
    const normalizedCode = countryCode.startsWith("+")
        ? countryCode.slice(1)
        : countryCode;

    return phone.startsWith(normalizedCode)
        ? phone.slice(normalizedCode.length)
        : phone;
};


export const convertlbhValue = (length: number, width: number, height: number) => {
    return `${length} x ${width}${height ? ` x ${height}` : ''} mm`;
}

export const handlePageDetailChange = (action: any, value: any, pageDetails: Pagination) => {
    let pageDetail: Pagination = pageDetails;

    switch (action) {
        case PageActions.OrderDetailChange: {
            const isAsc = pageDetail.sort_by === value && pageDetail.sort === ORDER_BY_ASC;
            pageDetail = {
                ...pageDetail,
                sort: isAsc ? ORDER_BY_DESC : ORDER_BY_ASC,
                sort_by: value,
            };
            break;
        }
        case PageActions.PageChange: {
            pageDetail = {
                ...pageDetail,
                page: value,
            };
            break;
        }
        case PageActions.RowsPerPageChange: {
            pageDetail = {
                ...pageDetail,
                page: Digits.One,
                limit: value,
                // offset: Digits.Zero,
            };
            break;
        }
    }
    return pageDetail;
};

export const truncatedText = (text: string, maxLength: number) => {
    if (text?.length <= maxLength) {
        return text;
    }

    const truncatedText = `${text?.substring(0, maxLength)}...`;

    return truncatedText;
};

// utils/currencyConverter.ts
export async function convertCurrency(amount: number, from: string, to: string) {
    try {
        const response = await fetch(
            `${process.env.NEXT_BASE_URL}/currency/convert-unirate?amount=${amount}&from=${from}&to=${to}`
        );
        console.log("🚀 ~ convertCurrency ~ response:", response)
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        if (data.success) {
            return {
                convertedAmount: data.convertedAmount,
                rate: data.convertedAmount / amount,
                targetCurrency: data.targetCurrency,
            };
        } else {
            throw new Error("Currency conversion failed");
        }
    } catch (error) {
        console.error("Error converting currency:", error);
        return null;
    }
}
