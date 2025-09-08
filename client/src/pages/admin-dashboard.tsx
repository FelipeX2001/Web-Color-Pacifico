import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { 
  LogOut, 
  Package, 
  DollarSign, 
  Users, 
  TrendingUp, 
  Eye,
  RefreshCw,
  CheckCircle,
  XCircle,
  Clock,
  CreditCard,
  MapPin,
  Phone,
  Mail,
  Calendar,
  Hash
} from "lucide-react";

interface Order {
  id: number;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  shippingCity: string;
  shippingAddress?: string;
  paymentMethod: string;
  totalAmount: string;
  discountAmount?: string;
  discountCode?: string;
  status: string;
  paymentStatus: string;
  ePaycoReference?: string;
  ePaycoTransactionId?: string;
  orderItems: string;
  createdAt?: string;
  updatedAt?: string;
}

interface AdminUser {
  id: number;
  email: string;
  name: string;
}

export default function AdminDashboard() {
  const [_, navigate] = useLocation();
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Check admin authentication
  useEffect(() => {
    const storedAdmin = sessionStorage.getItem('adminUser');
    if (!storedAdmin) {
      navigate("/admin");
      return;
    }
    setAdminUser(JSON.parse(storedAdmin));
  }, [navigate]);

  // Fetch all orders
  const { data: orders = [], isLoading, refetch } = useQuery<Order[]>({
    queryKey: ["/api/admin/orders"],
    enabled: !!adminUser,
  });

  // Update order status mutation
  const updateOrderMutation = useMutation({
    mutationFn: async ({ orderId, status, paymentStatus }: { orderId: number, status?: string, paymentStatus?: string }) => {
      const response = await apiRequest("PATCH", `/api/admin/orders/${orderId}`, {
        status,
        paymentStatus
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/orders"] });
      toast({
        title: "Pedido actualizado",
        description: "El estado del pedido se ha actualizado correctamente",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: "No se pudo actualizar el pedido",
        variant: "destructive",
      });
    },
  });

  // Logout mutation
  const logoutMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("POST", "/api/admin/logout");
    },
    onSuccess: () => {
      sessionStorage.removeItem('adminUser');
      navigate("/admin");
      toast({
        title: "Sesión cerrada",
        description: "Has cerrado sesión correctamente",
      });
    },
  });

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case "processing": return "bg-blue-100 text-blue-800 border-blue-300";
      case "completed": return "bg-green-100 text-green-800 border-green-300";
      case "cancelled": return "bg-red-100 text-red-800 border-red-300";
      default: return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  const getPaymentStatusColor = (paymentStatus: string) => {
    switch (paymentStatus) {
      case "pending": return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case "paid": return "bg-green-100 text-green-800 border-green-300";
      case "failed": return "bg-red-100 text-red-800 border-red-300";
      default: return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending": return <Clock className="h-4 w-4" />;
      case "processing": return <RefreshCw className="h-4 w-4" />;
      case "completed": return <CheckCircle className="h-4 w-4" />;
      case "cancelled": return <XCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const formatCurrency = (amount: string) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
    }).format(parseFloat(amount));
  };

  const formatDate = (dateString?: string) => {
    if (!dateString || dateString === 'now()') return 'Fecha no disponible';
    
    try {
      const date = new Date(dateString);
      return new Intl.DateTimeFormat('es-CO', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }).format(date);
    } catch {
      return 'Fecha inválida';
    }
  };

  // Calculate statistics
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum: number, order: Order) => sum + parseFloat(order.totalAmount), 0);
  const pendingOrders = orders.filter((order: Order) => order.status === 'pending').length;
  const completedOrders = orders.filter((order: Order) => order.status === 'completed').length;

  if (!adminUser) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Panel de Administración</h1>
              <p className="text-sm text-gray-600">Bienvenido, {adminUser.name}</p>
            </div>
            <div className="flex items-center gap-4">
              <Button
                onClick={() => refetch()}
                variant="outline"
                size="sm"
                disabled={isLoading}
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
                Actualizar
              </Button>
              <Button
                onClick={handleLogout}
                variant="destructive"
                size="sm"
                disabled={logoutMutation.isPending}
              >
                <LogOut className="h-4 w-4 mr-2" />
                Cerrar Sesión
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Package className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Pedidos</p>
                  <p className="text-2xl font-bold text-gray-900">{totalOrders}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <DollarSign className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Ingresos Totales</p>
                  <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalRevenue.toString())}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Clock className="h-8 w-8 text-yellow-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Pendientes</p>
                  <p className="text-2xl font-bold text-gray-900">{pendingOrders}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <CheckCircle className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Completados</p>
                  <p className="text-2xl font-bold text-gray-900">{completedOrders}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Orders Table */}
        <Card>
          <CardHeader>
            <CardTitle>Lista de Pedidos</CardTitle>
            <CardDescription>
              Gestiona todos los pedidos de tu tienda
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                <span className="ml-2">Cargando pedidos...</span>
              </div>
            ) : orders.length === 0 ? (
              <div className="text-center py-8">
                <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No hay pedidos disponibles</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Pedido</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Cliente</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Total</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Estado</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Pago</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Fecha</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order: Order) => (
                      <tr key={order.id} className="border-b hover:bg-gray-50">
                        <td className="py-4 px-4">
                          <div>
                            <p className="font-medium text-gray-900">{order.orderNumber}</p>
                            <p className="text-sm text-gray-500">#{order.id}</p>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div>
                            <p className="font-medium text-gray-900">{order.customerName}</p>
                            <p className="text-sm text-gray-500">{order.customerPhone}</p>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <p className="font-medium text-gray-900">{formatCurrency(order.totalAmount)}</p>
                          {order.discountAmount && parseFloat(order.discountAmount) > 0 && (
                            <p className="text-sm text-green-600">-{formatCurrency(order.discountAmount)}</p>
                          )}
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            {getStatusIcon(order.status)}
                            <Select
                              value={order.status}
                              onValueChange={(value) => updateOrderMutation.mutate({ orderId: order.id, status: value })}
                            >
                              <SelectTrigger className={`w-32 h-8 ${getStatusColor(order.status)}`}>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="pending">Pendiente</SelectItem>
                                <SelectItem value="processing">Procesando</SelectItem>
                                <SelectItem value="completed">Completado</SelectItem>
                                <SelectItem value="cancelled">Cancelado</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <Select
                            value={order.paymentStatus}
                            onValueChange={(value) => updateOrderMutation.mutate({ orderId: order.id, paymentStatus: value })}
                          >
                            <SelectTrigger className={`w-24 h-8 ${getPaymentStatusColor(order.paymentStatus)}`}>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pending">Pendiente</SelectItem>
                              <SelectItem value="paid">Pagado</SelectItem>
                              <SelectItem value="failed">Fallido</SelectItem>
                            </SelectContent>
                          </Select>
                        </td>
                        <td className="py-4 px-4 text-sm text-gray-600">
                          {formatDate(order.createdAt)}
                        </td>
                        <td className="py-4 px-4">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setSelectedOrder(order)}
                              >
                                <Eye className="h-4 w-4 mr-1" />
                                Ver
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                              <DialogHeader>
                                <DialogTitle>Detalles del Pedido {selectedOrder?.orderNumber}</DialogTitle>
                              </DialogHeader>
                              
                              {selectedOrder && (
                                <div className="space-y-6">
                                  {/* Customer Information */}
                                  <div>
                                    <h3 className="text-lg font-medium mb-3">Información del Cliente</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                      <div className="flex items-center gap-2">
                                        <Users className="h-4 w-4 text-gray-500" />
                                        <span>{selectedOrder.customerName}</span>
                                      </div>
                                      <div className="flex items-center gap-2">
                                        <Phone className="h-4 w-4 text-gray-500" />
                                        <span>{selectedOrder.customerPhone}</span>
                                      </div>
                                      {selectedOrder.customerEmail && (
                                        <div className="flex items-center gap-2">
                                          <Mail className="h-4 w-4 text-gray-500" />
                                          <span>{selectedOrder.customerEmail}</span>
                                        </div>
                                      )}
                                      <div className="flex items-center gap-2">
                                        <MapPin className="h-4 w-4 text-gray-500" />
                                        <span>{selectedOrder.shippingCity}</span>
                                      </div>
                                    </div>
                                    {selectedOrder.shippingAddress && (
                                      <div className="mt-2 flex items-center gap-2">
                                        <MapPin className="h-4 w-4 text-gray-500" />
                                        <span>Dirección: {selectedOrder.shippingAddress}</span>
                                      </div>
                                    )}
                                  </div>

                                  <Separator />

                                  {/* Order Information */}
                                  <div>
                                    <h3 className="text-lg font-medium mb-3">Información del Pedido</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                      <div className="flex items-center gap-2">
                                        <Hash className="h-4 w-4 text-gray-500" />
                                        <span>#{selectedOrder.id}</span>
                                      </div>
                                      <div className="flex items-center gap-2">
                                        <Calendar className="h-4 w-4 text-gray-500" />
                                        <span>{formatDate(selectedOrder.createdAt)}</span>
                                      </div>
                                      <div className="flex items-center gap-2">
                                        <CreditCard className="h-4 w-4 text-gray-500" />
                                        <span>{selectedOrder.paymentMethod}</span>
                                      </div>
                                      <div className="flex items-center gap-2">
                                        <DollarSign className="h-4 w-4 text-gray-500" />
                                        <span>{formatCurrency(selectedOrder.totalAmount)}</span>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Products */}
                                  <div>
                                    <h3 className="text-lg font-medium mb-3">Productos</h3>
                                    <div className="bg-gray-50 p-4 rounded-lg">
                                      <pre className="text-sm whitespace-pre-wrap">
                                        {JSON.stringify(JSON.parse(selectedOrder.orderItems), null, 2)}
                                      </pre>
                                    </div>
                                  </div>

                                  {/* Payment Information */}
                                  {selectedOrder.ePaycoReference && (
                                    <div>
                                      <h3 className="text-lg font-medium mb-3">Información de Pago</h3>
                                      <div className="grid grid-cols-1 gap-2">
                                        <div>
                                          <span className="text-sm font-medium">Referencia ePayco: </span>
                                          <span className="text-sm">{selectedOrder.ePaycoReference}</span>
                                        </div>
                                        {selectedOrder.ePaycoTransactionId && (
                                          <div>
                                            <span className="text-sm font-medium">ID Transacción: </span>
                                            <span className="text-sm">{selectedOrder.ePaycoTransactionId}</span>
                                          </div>
                                        )}
                                      </div>
                                    </div>
                                  )}
                                </div>
                              )}
                            </DialogContent>
                          </Dialog>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}