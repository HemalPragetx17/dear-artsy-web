import { IColumn } from "@/models/base-type";
import { handlePageDetailChange, truncatedText } from "@/utils/common-function";
import { PageActions } from "@/utils/enums";
import {
    Button,
    Chip,
    cn,
    Dropdown,
    DropdownItem,
    DropdownMenu,
    DropdownTrigger,
    SortDescriptor,
    Switch,
    Table,
    TableBody,
    TableCell,
    TableColumn,
    TableHeader,
    TableRow,
    Tooltip,
    User
} from "@heroui/react";
import React from "react";
import { AiOutlineDelete, AiOutlineEdit, AiOutlineEye } from 'react-icons/ai';
import { CgRadioChecked } from 'react-icons/cg';
import { PiInfoBold } from 'react-icons/pi';
import './custom-table.css';
import TableFooter from "./TableFooter";

const CustomUserComponent = (props: any) => {
    const { className, description, name, src } = props;
    return (
        <div tabIndex={-1} className={`${className} inline-flex items-center justify-center gap-2 rounded-small outline-none data-[focus-visible=true]:z-10 data-[focus-visible=true]:outline-2 data-[focus-visible=true]:outline-focus data-[focus-visible=true]:outline-offset-2 capitalize user-row`}>
            <span tabIndex={-1} className="flex relative justify-center items-center box-border overflow-hidden align-middle z-0 outline-none data-[focus-visible=true]:z-10 data-[focus-visible=true]:outline-2 data-[focus-visible=true]:outline-focus data-[focus-visible=true]:outline-offset-2 w-10 h-10 text-tiny bg-default text-default-foreground rounded-large transition-none">
                {src ?
                    <img src={src} className="flex object-cover w-full h-full duration-500! opacity-0 data-[loaded=true]:opacity-100 transition-none" alt="Dear Artsy" data-loaded="true" />
                    :
                    <span aria-label="Dima Handle" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-normal text-center text-inherit" role="img">
                        {name?.trim()?.slice(0, 3)}
                    </span>
                }
            </span>
            <div className="inline-flex flex-col items-start">
                <span className="text-small text-inherit">
                    {name}
                </span>
                <span className="text-tiny text-foreground-400">
                    {description}
                </span>
            </div>
        </div>
    );
};

const statusColorMap: Record<string, "success" | "warning" | "danger" | "default" | "primary" | "secondary"> = {
    shipped: "primary",
    delivered: "success",
    pending: "warning",
    paid: "success",
    unpaid: "danger",
    cancelled: "danger",
};

export enum ProviderStatusColor {
    active = "#209563",
    inactive = "#d27b3a",
}

export enum PaymentStatus {
    Paid = "paid",
    Unpaid = "unpaid",
}

export enum PaymentStatusColor {
    paid = "#209563",
    unpaid = "#c34a41",
}

export enum ProviderStatus {
    active = "active",
    inactive = "inactive",
}

export enum ProviderOrderStatus {
    Pending = 'pending',
    Shipped = 'shipped',
    Delivered = 'delivered',
    Cancelled = 'cancelled',
}

export enum ProviderOrderStatusColor {
    pending = "#d27b3a",
    shipped = "#6f7983",
    delivered = "#209563",
    cancelled = "#c34a41",
}

export function capitalize(str: string) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

const CustomTable = (props: any) => {
    const { columns, data, ActiveDeActiveSwitch, Info, Edit, Delete, View, sortRef, formRef, pageRef, totalCountRef } = props;

    const handleActiveDeactiveClick = (row: any) => {
        props.onActiveDeactiveClickReceived(row);
    };

    const handleInfoClick = (row: any) => {
        props.onInfoClickReceived(row);
    };

    const handleEditClick = (row: any) => {
        props.onEditClickReceived(row);
    };

    const handleDeleteClick = (id: number) => {
        props.onDeleteClickReceived(id);
    };

    const handleViewClick = (row: any) => {
        props.onViewClickReceived(row);
    };

    const handleSetPageDetails = (a: any, b: any) => {
        props.onSetPageDetailsReceived(a, b);
    };

    const handleSorting = (formData: any, data: SortDescriptor) => {
        props.onSortDetailsReceived(formData, data);
    };

    const handleStatusChangeClick = (userId: string, newStatus: string) => {
        props.onStatusChangeClickReceived(userId, newStatus)
    };

    const handleOrderStatusChangeClick = (userId: string, newStatus: string) => {
        props.onOrderStatusChangeClickReceived(userId, newStatus)
    };

    const handlePaymentStatusChangeClick = (userId: string, newStatus: string) => {
        props.onPaymentStatusChangeClickReceived(userId, newStatus)
    };

    const renderCell = React.useCallback((user: any, columnKey: any) => {
        const cellValue = user[columnKey];

        switch (columnKey) {
            case "index":
                return (
                    cellValue + ((pageRef.current.page - 1) * pageRef.current.limit)
                );
            case "full_name":
                return (
                    <CustomUserComponent
                        className="capitalize user-row"
                        src={user?.profile_pic}
                        description={user?.phone}
                        name={cellValue}
                    />
                );
            case "name":
                console.log("user", user)
                console.log("image", process.env.NEXT_IMAGE_URL + user?.primary_image)
                return (
                    <User
                        className="capitalize user-row"
                        avatarProps={{ radius: "lg", src: user?.image || process.env.NEXT_IMAGE_URL + user?.primary_image }}
                        name={cellValue}
                    >
                    </User>
                );
            case "title":
                return (
                    <User
                        className="capitalize user-row"
                        avatarProps={{ radius: "lg", src: user?.image }}
                        description={truncatedText(user?.description, 50)}
                        name={cellValue}
                    >
                    </User>
                );
            case "status":
                return (
                    <Chip className="chip" color={statusColorMap[user.status as keyof typeof statusColorMap]} size="sm" variant="flat">
                        {cellValue}
                    </Chip>
                );
            case "payment_status":
                return (
                    <Chip className="chip" color={statusColorMap[user.payment_status as keyof typeof statusColorMap]} size="sm" variant="flat">
                        {cellValue}
                    </Chip>
                );
            case "statusDropdown":
                return (
                    <Dropdown>
                        <DropdownTrigger>
                            <Button
                                variant="bordered"
                                className="drop-down-btn min-w-[110px]"
                            >
                                <CgRadioChecked color={ProviderStatusColor[user?.status as keyof typeof ProviderStatusColor]} />
                                {user?.status}
                                <img src='/back.svg' alt='Back' />
                            </Button>
                        </DropdownTrigger>
                        <DropdownMenu
                            aria-label="selection"
                            variant="flat"
                            disallowEmptySelection
                            selectionMode="single"
                            selectedKeys={user?.status}
                            onSelectionChange={(e: any) =>
                                handleStatusChangeClick(user?.id, e?.currentKey)
                            }
                        >
                            {Object.values(ProviderStatus).map((status) => (
                                <DropdownItem
                                    textValue={status}
                                    key={status}
                                    className="drop-down-btn-li"
                                >
                                    <CgRadioChecked
                                        color={ProviderStatusColor[status as keyof typeof ProviderStatusColor]}
                                    />
                                    {status}
                                </DropdownItem>
                            ))}
                        </DropdownMenu>
                    </Dropdown>
                );
            case "orderStatusDropdown":
                return (
                    <Dropdown>
                        <DropdownTrigger>
                            <Button
                                variant="bordered"
                                className="drop-down-btn min-w-[110px]"
                            >
                                <CgRadioChecked
                                    color={ProviderOrderStatusColor[user?.status as keyof typeof ProviderOrderStatusColor]}
                                />
                                {user?.status}
                                <img src="/back.svg" alt="Back" />
                            </Button>
                        </DropdownTrigger>
                        <DropdownMenu
                            aria-label="selection"
                            variant="flat"
                            disallowEmptySelection
                            selectionMode="single"
                            selectedKeys={user?.status}
                            onSelectionChange={(e: any) =>
                                handleOrderStatusChangeClick(user?.id, e?.currentKey)
                            }
                        >
                            {Object.values(ProviderOrderStatus).map((order) => {
                                return (
                                    <DropdownItem
                                        textValue={order}
                                        key={order}
                                        className="drop-down-btn-li"
                                    >
                                        <CgRadioChecked color={ProviderOrderStatusColor[order as keyof typeof ProviderOrderStatusColor]} />
                                        {order}
                                    </DropdownItem>
                                );
                            })}
                        </DropdownMenu>
                    </Dropdown>
                );
            case "paymentStatusDropdown":
                return (
                    <Dropdown>
                        <DropdownTrigger>
                            <Button
                                variant="bordered"
                                className="drop-down-btn min-w-[110px]"
                            >
                                <CgRadioChecked color={PaymentStatusColor[user?.payment_status as keyof typeof PaymentStatusColor]} />
                                {user?.payment_status}
                                <img src='/back.svg' alt='Back' />
                            </Button>
                        </DropdownTrigger>
                        <DropdownMenu
                            aria-label="selection"
                            variant="flat"
                            disallowEmptySelection
                            selectionMode="single"
                            selectedKeys={user?.payment_status}
                            onSelectionChange={(e: any) =>
                                handlePaymentStatusChangeClick(user?.id, e?.currentKey)
                            }
                        >
                            {Object.values(PaymentStatus).map((status) => (
                                <DropdownItem
                                    textValue={status}
                                    key={status}
                                    className="drop-down-btn-li"
                                >
                                    <CgRadioChecked
                                        color={PaymentStatusColor[status as keyof typeof PaymentStatusColor]}
                                    />
                                    {status}
                                </DropdownItem>
                            ))}
                        </DropdownMenu>
                    </Dropdown>
                );
            case "actions":
                return (
                    <div className="relative flex items-center gap-2 justify-center">
                        {ActiveDeActiveSwitch &&
                            <Switch
                                classNames={{
                                    base: cn(
                                        "inline-flex flex-row-reverse items-center",
                                        "justify-between cursor-pointer rounded-lg",
                                        "data-[selected=true]:border-primary",
                                    ),
                                    wrapper: "p-0 h-4 overflow-visible",
                                    thumb: cn("w-6 h-6 border-2",
                                        "group-data-[hover=true]:border-primary",
                                        //selected
                                        "group-data-[selected=true]:ml-6",
                                        // pressed
                                        "group-data-[pressed=true]:w-7",
                                        "group-data-[selected]:group-data-[pressed]:ml-4",
                                        "shadow-none"
                                    ),
                                }}
                                isSelected={user?.is_active || false}
                                onClick={() => handleActiveDeactiveClick(user)}
                            />
                        }
                        {Info && <Tooltip color="warning" content="Info">
                            <span
                                className="text-lg text-warning cursor-pointer active:opacity-50"
                                onClick={() => handleInfoClick(user)}
                            >
                                <div className="sidebar-icon bg-primary-200"><PiInfoBold /></div>
                            </span>
                        </Tooltip>}
                        {Edit && <Tooltip content="Edit">
                            <span
                                className="text-lg text-default-400 cursor-pointer active:opacity-50 sidebar-icon "
                                onClick={() => handleEditClick(user)}
                            >
                                <AiOutlineEdit className="edit-icon" />
                            </span>
                        </Tooltip>}
                        {Delete && <Tooltip color="danger" content="Delete">
                            <span
                                className="text-lg text-danger cursor-pointer active:opacity-50 sidebar-icon "
                                onClick={() => handleDeleteClick(user?.id)}
                            >
                                <AiOutlineDelete />
                            </span>
                        </Tooltip>}
                        {View && <Tooltip color="foreground" content="Details">
                            <span
                                className="text-lg text-foreground cursor-pointer active:opacity-50 sidebar-icon "
                                onClick={() => handleViewClick(user)}
                            >
                                <AiOutlineEye />
                            </span>
                        </Tooltip>}
                    </div>
                );
            case "description":
                return (
                    <div className="max-w-lg truncate" >
                        {cellValue}
                    </div>
                );
            default:
                return cellValue;
        }
    }, []);


    return (
        <>
            <Table
                isCompact
                removeWrapper
                className="custom-table"
                aria-label="Table with custom cells, pagination and sorting"
                checkboxesProps={{
                    classNames: {
                        wrapper: "after:bg-foreground after:text-background text-background",
                    },
                }}
                sortDescriptor={sortRef}
                onSortChange={(sortData: SortDescriptor) => handleSorting(
                    formRef.current?.values,
                    sortData
                )}
            >
                <TableHeader columns={columns}>
                    {(column: IColumn) => (
                        <TableColumn
                            key={column?.data}
                            style={{ minWidth: `${column?.width}px` }}
                            align={column?.data === "actions" ? "center" : "start"}
                            allowsSorting={column?.orderable}
                            className={column?.className}
                        >
                            <span className="text-base text-black">{column?.name}</span>
                        </TableColumn>
                    )}
                </TableHeader>
                <TableBody emptyContent="No data found" items={data}>
                    {(item: any) => (
                        <TableRow key={item?.id}>
                            {columns?.map((columnKey: any) => {
                                return <TableCell key={columnKey?.data} className={`${columnKey?.width ? 'space-normal' : ''}`} >{renderCell(item, columnKey?.data)}</TableCell>
                            })}
                        </TableRow>
                    )}
                </TableBody>
            </Table>
            {
                props.onSetPageDetailsReceived && (
                    <TableFooter
                        totalCount={totalCountRef?.current}
                        page={pageRef.current?.page}
                        rowsPerPage={pageRef.current?.limit}
                        onPageChange={(page: number) =>
                            handleSetPageDetails(
                                formRef.current?.values,
                                handlePageDetailChange(
                                    PageActions.PageChange,
                                    page,
                                    pageRef?.current
                                )
                            )
                        }
                        onRowsPerPageChange={(rowsPerPage: number) =>
                            handleSetPageDetails(
                                formRef.current?.values,
                                handlePageDetailChange(
                                    PageActions.RowsPerPageChange,
                                    rowsPerPage,
                                    pageRef?.current
                                )
                            )
                        }
                    />
                )}
        </>
    );
}
export default CustomTable;