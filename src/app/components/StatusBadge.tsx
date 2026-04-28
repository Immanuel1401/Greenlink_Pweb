interface StatusBadgeProps {
  status: "pending" | "paid" | "completed" | "cancelled" | "processing" | "shipped" | "in-transit" | "delivered";
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const statusConfig = {
    pending: {
      bg: "bg-orange-100",
      text: "text-orange-700",
      label: "Pending",
    },
    paid: {
      bg: "bg-blue-100",
      text: "text-blue-700",
      label: "Paid",
    },
    processing: {
      bg: "bg-purple-100",
      text: "text-purple-700",
      label: "Processing",
    },
    shipped: {
      bg: "bg-indigo-100",
      text: "text-indigo-700",
      label: "Shipped",
    },
    "in-transit": {
      bg: "bg-cyan-100",
      text: "text-cyan-700",
      label: "In Transit",
    },
    delivered: {
      bg: "bg-teal-100",
      text: "text-teal-700",
      label: "Delivered",
    },
    completed: {
      bg: "bg-green-100",
      text: "text-green-700",
      label: "Completed",
    },
    cancelled: {
      bg: "bg-red-100",
      text: "text-red-700",
      label: "Cancelled",
    },
  };

  const config = statusConfig[status];

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-medium ${config.bg} ${config.text}`}
    >
      {config.label}
    </span>
  );
}