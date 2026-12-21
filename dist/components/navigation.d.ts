import { type ComponentPropsWithRef } from "react";
import { type Painted } from "../shared.js";
export type BreadcrumbsProps = Painted<ComponentPropsWithRef<"nav">>;
export declare function Breadcrumbs({ color, className, children, ...props }: BreadcrumbsProps): import("react").JSX.Element;
export type PaginationProps = Omit<Painted<ComponentPropsWithRef<"nav">>, "children"> & {
    /** A one-based page index. */
    page: number;
    pageCount: number;
    onPageChange: (page: number) => void;
    getPageLabel?: (page: number) => string;
    previousLabel?: string;
    nextLabel?: string;
};
export declare function Pagination({ page, pageCount, onPageChange, className, color, previousLabel, nextLabel, getPageLabel, ...props }: PaginationProps): import("react").JSX.Element | null;
