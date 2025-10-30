'use client';

import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import {
    ColumnDef,
    ColumnFiltersState,
    SortingState,
    VisibilityState,
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    useReactTable,
} from '@tanstack/react-table';
import { saveAs } from 'file-saver';
import { Download } from 'lucide-react';
import * as React from 'react';
import * as XLSX from 'xlsx';

import { Button } from '@/components/ui/button';
// import { Checkbox } from "@/components/ui/checkbox"
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

type Props = {
    data: any[];
    columns: ColumnDef<any>[];
    placeholder?: string;
    searchableColumn?: string;
    actions?: any;
    type?: string;
};

export function DataTable({ data, columns, placeholder, searchableColumn, actions, type = 'items' }: Props) {
    const [sorting, setSorting] = React.useState<SortingState>([]);
    const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
    const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
    const [rowSelection, setRowSelection] = React.useState({});

    // Function to format data for export
    const formatDataForExport = () => {
        // Get header groups from the table instance
        const headerGroups = table.getHeaderGroups();
        const visibleHeaders = headerGroups[0].headers.filter(header => !header.isPlaceholder);
        
        // Get headers text
        const headers = visibleHeaders.map(header => {
            const content = flexRender(header.column.columnDef.header, header.getContext());
            if (typeof content === 'string') return content;
            if (content && typeof content === 'object' && 'props' in content) {
                const props = content.props as { children?: React.ReactNode };
                if (typeof props.children === 'string') return props.children;
            }
            return header.id;
        });

        // Get filtered and sorted data
        const exportData = table.getFilteredRowModel().rows.map((row) => {
            const rowData: Record<string, string> = {};
            
            // Use visible cells to get data
            row.getVisibleCells().forEach((cell, index) => {
                // Get rendered content from the cell
                const content = flexRender(cell.column.columnDef.cell, cell.getContext());
                
                let value: any = content;
                if (content && typeof content === 'object' && 'props' in content) {
                    const props = content.props as { children?: React.ReactNode };
                    value = typeof props.children === 'string' ? props.children : '';
                }

                // Handle special cases
                if (value instanceof Date) {
                    value = value.toISOString().split('T')[0];
                } else if (value === null || value === undefined) {
                    value = '';
                } else if (typeof value === 'object' && value !== null) {
                    value = JSON.stringify(value);
                }

                rowData[headers[index] || `Column ${index + 1}`] = String(value);
            });
            return rowData;
        });

        return { data: exportData, headers };
    };

    // Export to CSV
    const exportToCSV = () => {
        const { data: exportData, headers } = formatDataForExport();

        // Create CSV content
        const csvContent = [
            headers.join(','), // Headers row
            ...exportData.map((row) =>
                headers.map(header => {
                    const value = row[header];
                    // Escape special characters and wrap in quotes if needed
                    return typeof value === 'string' && (value.includes(',') || value.includes('"') || value.includes('\n'))
                        ? `"${value.replace(/"/g, '""')}"`
                        : value;
                }).join(',')
            )
        ].join('\n');

        // Create and download file
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        saveAs(blob, `${type}_export_${new Date().toISOString().split('T')[0]}.csv`);
    };

    // Export to Excel
    const exportToExcel = () => {
        const { data: exportData, headers } = formatDataForExport();
        const wb = XLSX.utils.book_new();
        
        // Convert data to array format for Excel
        const wsData = [
            headers,
            ...exportData.map(row => headers.map(header => row[header]))
        ];
        
        const ws = XLSX.utils.aoa_to_sheet(wsData);
        XLSX.utils.book_append_sheet(wb, ws, 'Data');        XLSX.utils.book_append_sheet(wb, ws, 'Data');
        // Generate buffer
        const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
        const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
        saveAs(blob, `${type}_export_${new Date().toISOString().split('T')[0]}.xlsx`);
    };

    const table = useReactTable({
        data,
        columns,
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        onColumnVisibilityChange: setColumnVisibility,
        onRowSelectionChange: setRowSelection,
        state: {
            sorting,
            columnFilters,
            columnVisibility,
            rowSelection,
        },
    });

    return (
        <div className="w-full">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    {searchableColumn && (
                        <Input
                            placeholder={placeholder}
                            value={(table.getColumn(searchableColumn)?.getFilterValue() as string) ?? ''}
                            onChange={(event) => table.getColumn(searchableColumn)?.setFilterValue(event.target.value)}
                            className="max-w-sm"
                        />
                    )}
                </div>

                <div className="flex items-center gap-4">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="sm">
                                <Download className="mr-2 h-4 w-4" />
                                Export
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={exportToCSV}>Export as CSV</DropdownMenuItem>
                            <DropdownMenuItem onClick={exportToExcel}>Export as Excel</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                    {actions}
                </div>
            </div>
            <div className="mt-2 grid w-full grid-cols-1 overflow-y-auto rounded-md border">
                <Table className="w-full">
                    <TableHeader>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id}>
                                {headerGroup.headers.map((header) => {
                                    return (
                                        <TableHead key={header.id}>
                                            {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                                        </TableHead>
                                    );
                                })}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {table.getRowModel().rows?.length ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow key={row.id} data-state={row.getIsSelected() && 'selected'}>
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={columns.length} className="py-5 text-center">
                                    No results.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
            <div className="flex items-center justify-end space-x-2 py-4">
                <div className="text-muted-foreground flex-1 text-sm">
                    Total {type} : <b>{table.getFilteredRowModel().rows.length}</b>
                </div>
                <div className="space-x-2">
                    <Button variant="outline" size="sm" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
                        Previous
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
                        Next
                    </Button>
                </div>
            </div>
        </div>
    );
}
