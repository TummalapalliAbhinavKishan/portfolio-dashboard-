"use client";

import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getGroupedRowModel,
  flexRender,
  createColumnHelper,
  SortingState,
  GroupingState,
} from "@tanstack/react-table";
import { useState, useMemo } from "react";
import { Stock } from "@/types/portfolio";

interface Props {
  stocks: Stock[];
}


function formatINR(value: number | null): string {
  if (value === null || value === undefined) return "N/A";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(value);
}


const columnHelper = createColumnHelper<Stock>();

export default function PortfolioTable({ stocks }: Props) {
 
  const [sorting, setSorting] = useState<SortingState>([]);
 
  const [grouping, setGrouping] = useState<GroupingState>(["sector"]);

 
  const columns = useMemo(
    () => [
    
      columnHelper.accessor("sector", {
        header: "Sector",
        cell: (info) => info.getValue(),
        enableGrouping: true,
      }),

      
      columnHelper.accessor("name", {
        header: "Stock Name",
        cell: (info) => (
          <span className="font-medium text-white">{info.getValue()}</span>
        ),
        enableGrouping: false,
      }),

     
      columnHelper.accessor("nseCode", {
        header: "NSE/BSE",
        cell: (info) => (
          <span className="text-blue-400 font-mono text-xs">
            {info.getValue()}
          </span>
        ),
        enableGrouping: false,
      }),

      
      columnHelper.accessor("purchasePrice", {
        header: "Purchase Price",
        cell: (info) => (
          <span className="text-gray-300">₹{info.getValue().toLocaleString("en-IN")}</span>
        ),
        enableGrouping: false,
      }),

   
      columnHelper.accessor("qty", {
        header: "Qty",
        cell: (info) => <span className="text-gray-300">{info.getValue()}</span>,
        enableGrouping: false,
      }),

     
      columnHelper.accessor("investment", {
        header: "Investment",
        cell: (info) => (
          <span className="text-gray-300">{formatINR(info.getValue())}</span>
        ),
        enableGrouping: false,
      }),

      
      columnHelper.accessor("portfolioPercent", {
        header: "Portfolio %",
        cell: (info) => (
          <span className="text-gray-400">{info.getValue()}%</span>
        ),
        enableGrouping: false,
      }),

   
      columnHelper.accessor("cmp", {
        header: "CMP (Live)",
        cell: (info) => {
          const val = info.getValue();
          return val !== null ? (
            <span className="text-yellow-400 font-semibold">
              ₹{val.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
            </span>
          ) : (
            <span className="text-gray-600">Loading...</span>
          );
        },
        enableGrouping: false,
      }),

     
      columnHelper.accessor("presentValue", {
        header: "Present Value",
        cell: (info) => (
          <span className="text-white">{formatINR(info.getValue())}</span>
        ),
        enableGrouping: false,
      }),

     
      columnHelper.accessor("gainLoss", {
        header: "Gain / Loss",
        cell: (info) => {
          const val = info.getValue();
          if (val === null) return <span className="text-gray-600">-</span>;
          const isGain = val >= 0;
          return (
            <div>
              <span
                className={`font-semibold ${
                  isGain ? "text-green-400" : "text-red-400"
                }`}
              >
                {isGain ? "+" : ""}
                {formatINR(val)}
              </span>
              <br />
              <span
                className={`text-xs ${
                  isGain ? "text-green-500" : "text-red-500"
                }`}
              >
                ({isGain ? "▲" : "▼"}{" "}
                {Math.abs(info.row.original.gainLossPercent ?? 0).toFixed(2)}%)
              </span>
            </div>
          );
        },
        enableGrouping: false,
      }),

      columnHelper.accessor("pe", {
        header: "P/E Ratio",
        cell: (info) => {
          const val = info.getValue();
          return val !== null ? (
            <span className="text-purple-400">{val}</span>
          ) : (
            <span className="text-gray-600">N/A</span>
          );
        },
        enableGrouping: false,
      }),

     
      columnHelper.accessor("latestEarnings", {
        header: "Earnings (EPS)",
        cell: (info) => {
          const val = info.getValue();
          return val !== null ? (
            <span className="text-cyan-400">₹{val}</span>
          ) : (
            <span className="text-gray-600">N/A</span>
          );
        },
        enableGrouping: false,
      }),
    ],
    []
  );

 
  const table = useReactTable({
    data: stocks,
    columns,
    state: {
      sorting,
      grouping,
    },
    onSortingChange: setSorting,
    onGroupingChange: setGrouping,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getGroupedRowModel: getGroupedRowModel(), 
  });

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
      <div className="p-4 border-b border-gray-800 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-gray-300">
          Holdings ({stocks.length} stocks)
        </h2>
        {}
        <button
          onClick={() => setGrouping(grouping.length > 0 ? [] : ["sector"])}
          className="text-sm bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-1.5 rounded-lg transition-colors"
        >
          {grouping.length > 0 ? "Ungroup" : "Group by Sector"}
        </button>
      </div>

      {}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          {}
          <thead className="bg-gray-800/60">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                 
                  if (header.column.id === "sector") return null;
                  return (
                    <th
                      key={header.id}
                      className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider whitespace-nowrap cursor-pointer hover:text-white"
                      onClick={header.column.getToggleSortingHandler()}
                    >
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                      {}
                      {header.column.getIsSorted() === "asc" && " ↑"}
                      {header.column.getIsSorted() === "desc" && " ↓"}
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>

          {}
          <tbody>
            {table.getRowModel().rows.map((row) => {
              
              if (row.getIsGrouped()) {
                const sectorName = row.getValue("sector") as string;
                return (
                  <tr
                    key={row.id}
                    className="bg-gray-800/40 cursor-pointer hover:bg-gray-800/60"
                    onClick={row.getToggleExpandedHandler()}
                  >
                    <td
                      colSpan={columns.length - 1}
                      className="px-4 py-2.5 font-semibold text-gray-200"
                    >
                      <span className="mr-2">
                        {row.getIsExpanded() ? "▼" : "▶"}
                      </span>
                      <span className="text-blue-400">{sectorName}</span>
                      <span className="text-gray-500 text-xs ml-2">
                        ({row.subRows.length} stocks)
                      </span>
                    </td>
                  </tr>
                );
              }

              
              return (
                <tr
                  key={row.id}
                  className="border-t border-gray-800/50 hover:bg-gray-800/30 transition-colors"
                >
                  {row.getVisibleCells().map((cell) => {
                   
                    if (cell.column.id === "sector") return null;
                    return (
                      <td key={cell.id} className="px-4 py-3 whitespace-nowrap">
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
