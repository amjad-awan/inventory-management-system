"use client";
import { Search, Plus } from "lucide-react";

interface Props {
  searchTerm: string;
  setSearchTerm: (val: string) => void;
  onAddClick: () => void;
}

export default function SalesHeader({ searchTerm, setSearchTerm, onAddClick }: Props) {
  return (
    <div className="p-6 border-b border-border flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
      <div className="flex-1 relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search by product or salesperson..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
        />
      </div>

      <button
        onClick={onAddClick}
        className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium text-sm"
      >
        <Plus className="w-4 h-4" />
        <span className="hidden sm:inline">Add Sale</span>
      </button>
    </div>
  );
}
