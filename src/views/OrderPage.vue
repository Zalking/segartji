<template>
  <v-app class="checkout-app">
    <v-app-bar app flat class="checkout-bar">
      <v-container class="checkout-nav d-flex align-center">
        <div class="brand-mark">Segartji.</div>
        <v-divider vertical class="mx-5"></v-divider>
        <span class="text-grey-darken-1 font-weight-medium"
          >Order Overview</span
        >
        <v-spacer></v-spacer>
        <v-btn
          variant="text"
          color="teal-darken-3"
          to="/menu"
          class="text-capitalize"
        >
          <v-icon start>mdi-silverware-fork-knife</v-icon>
          Menu
        </v-btn>
      </v-container>
    </v-app-bar>

    <v-main>
      <v-container class="checkout-shell">
        <div class="checkout-progress">
          <template v-for="(step, index) in checkoutSteps" :key="step.value">
            <div
              class="step"
              :class="{
                'is-done': currentStep > step.value,
                'is-active': currentStep === step.value,
              }"
            >
              <v-icon v-if="currentStep > step.value" size="18"
                >mdi-check</v-icon
              >
              <span v-else class="step-number">{{ step.value }}</span>
              <span>{{ step.label }}</span>
            </div>
            <div
              v-if="index < checkoutSteps.length - 1"
              class="step-line"
            ></div>
          </template>
        </div>

        <div v-if="receipt" class="complete-layout">
          <section class="receipt-card">
            <div class="receipt-success">
              <v-icon size="56">mdi-check-decagram</v-icon>
            </div>
            <p class="eyebrow">Complete Order</p>
            <h1 class="section-title">Pesanan berhasil dibuat</h1>
            <p class="section-copy">
              Simpan nomor pesanan ini sebagai bukti transaksi saat mengambil
              pesanan.
            </p>

            <div class="receipt-number">
              <span>Nomor Pesanan</span>
              <strong>{{ receipt.orderNumber }}</strong>
            </div>

            <div class="receipt-summary">
              <div class="receipt-row">
                <span>Status Pembayaran</span>
                <strong>{{ receipt.paymentStatus }}</strong>
              </div>
              <div class="receipt-row">
                <span>Metode Pembayaran</span>
                <strong>{{ receipt.paymentMethod }}</strong>
              </div>
              <div class="receipt-row">
                <span>Tipe Pesanan</span>
                <strong>{{ receipt.serviceType }}</strong>
              </div>
              <div class="receipt-row">
                <span>Waktu Transaksi</span>
                <strong>{{ receipt.createdAt }}</strong>
              </div>
            </div>

            <div class="receipt-items">
              <p class="option-title">Detail Item</p>
              <div
                v-for="item in receipt.items"
                :key="item.menu_id"
                class="receipt-item"
              >
                <span>{{ item.quantity }}x {{ item.name }}</span>
                <strong
                  >Rp {{ formatCurrency(item.price * item.quantity) }}</strong
                >
              </div>
            </div>

            <v-divider class="my-4"></v-divider>

            <div class="bill-row total">
              <span>Total</span>
              <strong>Rp {{ formatCurrency(receipt.total) }}</strong>
            </div>

            <div class="receipt-actions">
              <v-btn
                color="teal-darken-2"
                to="/menu"
                class="text-capitalize rounded-lg"
              >
                <v-icon start>mdi-silverware-fork-knife</v-icon>
                Pesan Lagi
              </v-btn>
            </div>
          </section>
        </div>

        <v-row v-else class="checkout-layout" no-gutters>
          <v-col cols="12" lg="7" class="summary-pane">
            <section>
              <p class="eyebrow">Summary Order</p>
              <h1 class="section-title">Cek menu pilihanmu</h1>
              <p class="section-copy">
                Pastikan item, jumlah, dan tipe pesanan sudah benar sebelum
                lanjut bayar.
              </p>

              <div v-if="cart.length" class="cart-box">
                <div v-for="item in cart" :key="item.menu_id" class="cart-item">
                  <v-img
                    :src="getImageUrl(item.image_path)"
                    width="112"
                    height="92"
                    cover
                    class="item-image"
                  ></v-img>

                  <div class="item-content">
                    <div class="d-flex justify-space-between ga-4">
                      <div>
                        <h2 class="item-name">{{ item.name }}</h2>
                        <p class="item-price">
                          Rp {{ formatCurrency(item.price) }}
                        </p>
                      </div>
                      <div class="item-total">
                        Rp {{ formatCurrency(item.price * item.quantity) }}
                      </div>
                    </div>

                    <div class="item-actions">
                      <div class="qty-control" aria-label="Atur jumlah item">
                        <v-btn
                          icon="mdi-minus"
                          size="x-small"
                          variant="text"
                          @click="decrementQty(item.menu_id)"
                        ></v-btn>
                        <span>{{ item.quantity }}</span>
                        <v-btn
                          icon="mdi-plus"
                          size="x-small"
                          variant="text"
                          @click="incrementQty(item.menu_id)"
                        ></v-btn>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div v-else class="empty-cart">
                <v-icon size="42" color="teal-darken-2"
                  >mdi-cart-outline</v-icon
                >
                <h2>Keranjang masih kosong</h2>
                <p>Pilih menu dulu supaya pesanan bisa diproses.</p>
                <v-btn
                  color="teal-darken-2"
                  to="/menu"
                  class="text-capitalize rounded-lg"
                >
                  Lihat Menu
                </v-btn>
              </div>
            </section>

            <section class="service-section">
              <p class="option-title">Pilih Tipe Pesanan</p>
              <v-radio-group
                v-model="order.serviceType"
                hide-details
                class="service-group"
              >
                <label
                  v-for="option in serviceOptions"
                  :key="option.value"
                  class="choice-card"
                  :class="{ 'is-selected': order.serviceType === option.value }"
                >
                  <div class="choice-icon">
                    <v-icon>{{ option.icon }}</v-icon>
                  </div>
                  <div>
                    <h3>{{ option.title }}</h3>
                    <p>{{ option.description }}</p>
                  </div>
                  <v-spacer></v-spacer>
                  <v-radio
                    :value="option.value"
                    color="teal-darken-2"
                  ></v-radio>
                </label>
              </v-radio-group>
            </section>
          </v-col>

          <v-col cols="12" lg="5" class="payment-pane">
            <section class="payment-card">
              <p class="eyebrow">Payment Details</p>
              <h2 class="section-title">Pilih metode pembayaran</h2>
              <p class="section-copy">
                Bayar langsung dengan Midtrans atau selesaikan pembayaran di
                kasir.
              </p>

              <v-radio-group
                v-model="order.paymentMethod"
                hide-details
                class="payment-group"
              >
                <label
                  v-for="method in paymentOptions"
                  :key="method.value"
                  class="payment-option"
                  :class="{
                    'is-selected': order.paymentMethod === method.value,
                  }"
                >
                  <div class="payment-icon">
                    <v-icon>{{ method.icon }}</v-icon>
                  </div>
                  <div>
                    <h3>{{ method.title }}</h3>
                    <p>{{ method.description }}</p>
                  </div>
                  <v-spacer></v-spacer>
                  <v-radio
                    :value="method.value"
                    color="teal-darken-2"
                  ></v-radio>
                </label>
              </v-radio-group>

              <div class="customer-box">
                <p class="option-title">Data Pemesan</p>
                <v-text-field
                  v-model="customer.name"
                  label="Nama Lengkap"
                  variant="outlined"
                  density="comfortable"
                  color="teal-darken-2"
                  hide-details
                ></v-text-field>
                <v-text-field
                  v-model="customer.phone"
                  label="Nomor Handphone"
                  variant="outlined"
                  density="comfortable"
                  color="teal-darken-2"
                  hide-details
                ></v-text-field>
                <v-text-field
                  v-model="customer.note"
                  label="Catatan Tambahan"
                  variant="outlined"
                  density="comfortable"
                  color="teal-darken-2"
                  hide-details
                ></v-text-field>
              </div>

              <div class="bill-box">
                <div class="bill-row">
                  <span>Subtotal</span>
                  <strong>Rp {{ formatCurrency(subtotal) }}</strong>
                </div>
                <div class="bill-row">
                  <span>Biaya layanan</span>
                  <strong>Rp 0</strong>
                </div>
                <v-divider class="my-3"></v-divider>
                <div class="bill-row total">
                  <span>Total</span>
                  <strong>Rp {{ formatCurrency(total) }}</strong>
                </div>
              </div>

              <v-btn
                color="grey-darken-4"
                block
                size="large"
                class="pay-button text-capitalize"
                :loading="loading"
                :disabled="!isFormValid"
                @click="handleCheckout"
              >
                <v-icon start>{{
                  order.paymentMethod === "cashier"
                    ? "mdi-cash-register"
                    : "mdi-credit-card-check"
                }}</v-icon>
                {{ checkoutLabel }}
              </v-btn>
            </section>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
import { computed, ref } from "vue";
import axios from "axios";
import { useCart } from "../composables/useCart";

const imageBaseUrl = "http://127.0.0.1:8000/images";

export default {
  setup() {
    const { cart, incrementQty, decrementQty, clearCart, subtotal } = useCart();
    const loading = ref(false);
    const currentStep = ref(2);
    const receipt = ref(null);
    const customer = ref({
      name: "",
      phone: "",
      note: "",
    });
    const order = ref({
      serviceType: "dine-in",
      paymentMethod: "midtrans",
    });

    const checkoutSteps = [
      { value: 1, label: "Menu" },
      { value: 2, label: "Order Details" },
      { value: 3, label: "Payment" },
      { value: 4, label: "Complete Order" },
    ];

    const serviceOptions = [
      {
        value: "dine-in",
        title: "Makan di Tempat",
        description: "Pesanan disiapkan untuk dinikmati langsung di Segartji.",
        icon: "mdi-silverware-fork-knife",
      },
      {
        value: "takeaway",
        title: "Bawa Pulang",
        description: "Pesanan dikemas rapi untuk dibawa pulang.",
        icon: "mdi-shopping-outline",
      },
    ];

    const paymentOptions = [
      {
        value: "midtrans",
        title: "Midtrans Transfer",
        description:
          "Bayar online lewat transfer bank, e-wallet, atau metode Midtrans lainnya.",
        icon: "mdi-bank-transfer",
      },
      {
        value: "cashier",
        title: "Bayar di Kasir",
        description:
          "Konfirmasi pesanan sekarang, lalu selesaikan pembayaran di kasir.",
        icon: "mdi-cash-register",
      },
    ];

    const total = computed(() => subtotal.value);
    const isFormValid = computed(
      () =>
        cart.value.length > 0 &&
        customer.value.name.trim() !== "" &&
        customer.value.phone.trim() !== "",
    );
    const checkoutLabel = computed(() =>
      order.value.paymentMethod === "cashier"
        ? `Konfirmasi Rp ${formatCurrency(total.value)}`
        : `Bayar Rp ${formatCurrency(total.value)}`,
    );

    const formatCurrency = (value) =>
      Number(value || 0).toLocaleString("id-ID");

    const getImageUrl = (imagePath) =>
      imagePath
        ? `${imageBaseUrl}/${imagePath}`
        : "https://via.placeholder.com/300x240?text=Segartji";

    const getSnapToken = (response) =>
      response?.snap_token ||
      response?.snapToken ||
      response?.token ||
      response?.order?.snap_token ||
      response?.order?.snapToken ||
      response?.payment?.snap_token ||
      response?.payment?.snapToken ||
      response?.payment?.token ||
      response?.payments?.[0]?.snap_token ||
      response?.payments?.[0]?.snapToken ||
      response?.payments?.[0]?.token ||
      response?.data?.snap_token ||
      response?.data?.snapToken ||
      response?.data?.token;

    const getOrderNumber = (response, transactionResult) =>
      transactionResult?.order_id ||
      transactionResult?.transaction_id ||
      response?.order_id ||
      response?.orderId ||
      response?.order_number ||
      response?.invoice_number ||
      response?.invoiceNumber ||
      response?.transaction_id ||
      response?.order?.order_id ||
      response?.order?.order_number ||
      response?.order?.invoice_number ||
      response?.payment?.order_id ||
      response?.payment?.transaction_id ||
      response?.data?.order_id ||
      response?.data?.order_number ||
      response?.data?.invoice_number ||
      `#SGTJ-${Date.now().toString().slice(-10)}`;

    const getServiceLabel = (serviceType) =>
      serviceOptions.find((option) => option.value === serviceType)?.title ||
      serviceType;

    const getPaymentLabel = (paymentMethod) =>
      paymentOptions.find((option) => option.value === paymentMethod)?.title ||
      paymentMethod;

    const createReceipt = (
      checkoutResponse = {},
      transactionResult = {},
      status = "Pembayaran Berhasil",
    ) => {
      receipt.value = {
        orderNumber: getOrderNumber(checkoutResponse, transactionResult),
        paymentStatus: status,
        paymentMethod: getPaymentLabel(order.value.paymentMethod),
        serviceType: getServiceLabel(order.value.serviceType),
        createdAt: new Intl.DateTimeFormat("id-ID", {
          dateStyle: "medium",
          timeStyle: "short",
        }).format(new Date()),
        customer: { ...customer.value },
        items: cart.value.map((item) => ({ ...item })),
        total: total.value,
      };
      currentStep.value = 4;
      clearCart();
    };

    const handleCheckout = async () => {
      if (!isFormValid.value) return;

      loading.value = true;
      currentStep.value = 3;

      if (order.value.paymentMethod === "cashier") {
        createReceipt({}, {}, "Menunggu Pembayaran di Kasir");
        loading.value = false;
        return;
      }

      try {
        const payload = {
          customer_name: customer.value.name,
          customer_phone: customer.value.phone,
          note: customer.value.note,
          items: cart.value.map((item) => ({
            menu_id: item.menu_id,
            quantity: item.quantity,
          })),
          service_type: order.value.serviceType,
          payment_method: order.value.paymentMethod,
          total_amount: total.value,
        };
        const res = await axios.post(
          "http://127.0.0.1:8000/api/checkout",
          payload,
        );
        const snapToken = getSnapToken(res.data);

        if (!snapToken) {
          console.error("Checkout response missing snap token:", res.data);
          alert(
            "Checkout berhasil dipanggil, tetapi backend tidak mengirim snap token Midtrans.",
          );
          return;
        }

        if (!window.snap) {
          alert(
            "Midtrans Snap belum dimuat. Pastikan script Snap sudah dipasang di index.html.",
          );
          return;
        }

        window.snap.pay(snapToken, {
          onSuccess: (result) => {
            createReceipt(res.data, result, "Pembayaran Berhasil");
            loading.value = false;
          },
          onPending: (result) => {
            createReceipt(res.data, result, "Menunggu Pembayaran");
            loading.value = false;
          },
          onClose: () => {
            currentStep.value = 2;
            loading.value = false;
          },
          onError: () => {
            alert("Pembayaran gagal.");
            currentStep.value = 2;
            loading.value = false;
          },
        });
      } catch (error) {
        console.error("Checkout error:", {
          message: error.message,
          status: error.response?.status,
          data: error.response?.data,
        });

        const errorMessage =
          error.response?.data?.message ||
          "Gagal menghubungi server checkout. Pastikan backend Laravel masih berjalan di http://127.0.0.1:8000.";

        alert(errorMessage);
        currentStep.value = 2;
      } finally {
        loading.value = false;
      }
    };

    return {
      cart,
      incrementQty,
      decrementQty,
      subtotal,
      total,
      customer,
      order,
      loading,
      currentStep,
      receipt,
      checkoutSteps,
      isFormValid,
      serviceOptions,
      paymentOptions,
      checkoutLabel,
      formatCurrency,
      getImageUrl,
      handleCheckout,
    };
  },
};
</script>

<style scoped>
.checkout-app {
  background: #eef1f5;
  color: #101421;
}

.checkout-bar {
  border-bottom: 1px solid #dfe4ea;
  background: #ffffff;
}

.checkout-nav {
  max-width: 1320px;
}

.brand-mark {
  font-size: 1.5rem;
  font-weight: 900;
  color: #0a0d18;
}

.checkout-shell {
  max-width: 1320px;
  padding: 32px 16px 56px;
}

.checkout-progress {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 14px;
  min-height: 70px;
  padding: 0 56px;
  background: #ffffff;
  border: 1px solid #e2e7ed;
  border-bottom: 0;
}

.step {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #8a94a3;
  font-weight: 700;
}

.step.is-active,
.step.is-done {
  color: #101421;
}

.step.is-done .v-icon,
.step-number {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 999px;
  background: #d7fbeb;
  color: #12a66f;
}

.step-number {
  background: #eef1f5;
  color: #101421;
  font-size: 0.85rem;
}

.step-line {
  width: 64px;
  border-top: 2px dashed #d3d9e1;
}

.checkout-layout {
  background: #ffffff;
  border: 1px solid #e2e7ed;
  min-height: 720px;
}

.complete-layout {
  display: grid;
  place-items: center;
  min-height: 720px;
  padding: 56px 18px;
  border: 1px solid #e2e7ed;
  background: #ffffff;
}

.receipt-card {
  width: min(100%, 620px);
  padding: 40px;
  border: 1px solid #dce2e8;
  border-radius: 8px;
  background: #ffffff;
  box-shadow: 0 18px 48px rgba(15, 23, 42, 0.08);
}

.receipt-success {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 78px;
  height: 78px;
  margin-bottom: 22px;
  border-radius: 999px;
  background: #dffbf3;
  color: #0f9f8f;
}

.receipt-number {
  display: grid;
  gap: 8px;
  margin: 28px 0;
  padding: 20px;
  border: 1px dashed #9fb7c8;
  border-radius: 8px;
  background: #f8fafc;
}

.receipt-number span,
.receipt-row span {
  color: #667085;
  font-weight: 700;
}

.receipt-number strong {
  color: #0f766e;
  font-size: 1.5rem;
  font-weight: 900;
}

.receipt-summary,
.receipt-items {
  display: grid;
  gap: 12px;
}

.receipt-row,
.receipt-item {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 18px;
}

.receipt-row strong,
.receipt-item strong {
  color: #101421;
  text-align: right;
}

.receipt-items {
  margin-top: 28px;
}

.receipt-item {
  padding: 12px 0;
  border-bottom: 1px solid #edf0f3;
}

.receipt-item:last-child {
  border-bottom: 0;
}

.receipt-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 26px;
}

.summary-pane,
.payment-pane {
  padding: 52px 72px;
}

.summary-pane {
  border-right: 1px solid #e8edf2;
}

.payment-pane {
  background: #f8fafc;
}

.eyebrow {
  margin-bottom: 8px;
  color: #0f766e;
  font-size: 0.8rem;
  font-weight: 800;
  letter-spacing: 0;
  text-transform: uppercase;
}

.section-title {
  margin: 0;
  font-size: clamp(1.55rem, 2vw, 2rem);
  font-weight: 900;
  line-height: 1.2;
}

.section-copy {
  max-width: 520px;
  margin: 12px 0 28px;
  color: #626b78;
  font-size: 1rem;
  line-height: 1.5;
}

.cart-box {
  display: grid;
  gap: 18px;
  padding: 22px;
  border: 1px solid #cfd6df;
  border-radius: 8px;
  background: #ffffff;
}

.cart-item {
  display: grid;
  grid-template-columns: 112px 1fr;
  gap: 20px;
  align-items: center;
}

.item-image {
  border: 1px solid #dce2e8;
  border-radius: 8px;
  background: #f3f5f7;
}

.item-name {
  margin: 0;
  font-size: 1rem;
  font-weight: 900;
  line-height: 1.35;
}

.item-price {
  margin: 10px 0 0;
  color: #101421;
  font-weight: 900;
}

.item-total {
  min-width: 112px;
  text-align: right;
  color: #4c5562;
  font-weight: 800;
}

.item-actions {
  display: flex;
  justify-content: flex-start;
  margin-top: 12px;
}

.qty-control {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 104px;
  height: 36px;
  padding: 0 4px;
  border: 1px solid #d7dde5;
  border-radius: 999px;
  font-weight: 800;
}

.empty-cart {
  display: grid;
  justify-items: center;
  gap: 10px;
  padding: 56px 24px;
  border: 1px dashed #b9c4cf;
  border-radius: 8px;
  color: #667085;
  text-align: center;
}

.empty-cart h2 {
  margin: 0;
  color: #101421;
  font-size: 1.15rem;
}

.empty-cart p {
  margin: 0 0 8px;
}

.service-section {
  margin-top: 34px;
}

.option-title {
  margin-bottom: 12px;
  font-size: 1rem;
  font-weight: 900;
}

.service-group,
.payment-group {
  display: grid;
  gap: 14px;
}

.customer-box {
  display: grid;
  gap: 12px;
  margin-top: 28px;
}

.choice-card,
.payment-option {
  display: flex;
  align-items: center;
  gap: 18px;
  width: 100%;
  padding: 20px;
  border: 1px solid #d8dee6;
  border-radius: 8px;
  background: #ffffff;
  cursor: pointer;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.choice-card.is-selected,
.payment-option.is-selected {
  border-color: #111827;
  box-shadow: 0 12px 28px rgba(15, 23, 42, 0.08);
}

.choice-icon,
.payment-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 58px;
  height: 58px;
  border-radius: 8px;
  background: #f0fdfa;
  color: #0f766e;
}

.choice-card h3,
.payment-option h3 {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 900;
}

.choice-card p,
.payment-option p {
  margin: 5px 0 0;
  color: #6b7280;
  line-height: 1.4;
}

.payment-card {
  position: sticky;
  top: 100px;
}

.bill-box {
  margin: 28px 0;
}

.bill-row {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  margin: 14px 0;
  color: #333b48;
}

.bill-row.total {
  color: #101421;
  font-size: 1.1rem;
  font-weight: 900;
}

.pay-button {
  min-height: 58px;
  border-radius: 8px;
  font-weight: 900;
}

@media (max-width: 1279px) {
  .checkout-progress {
    justify-content: flex-start;
    padding: 0 28px;
    overflow-x: auto;
  }

  .summary-pane {
    border-right: 0;
    border-bottom: 1px solid #e8edf2;
  }

  .summary-pane,
  .payment-pane {
    padding: 40px 32px;
  }

  .payment-card {
    position: static;
  }

  .complete-layout {
    min-height: 620px;
  }
}

@media (max-width: 700px) {
  .checkout-shell {
    padding: 16px 10px 36px;
  }

  .checkout-progress {
    display: none;
  }

  .checkout-layout {
    border-radius: 8px;
    overflow: hidden;
  }

  .complete-layout {
    min-height: auto;
    padding: 0;
    border-radius: 8px;
    overflow: hidden;
  }

  .receipt-card {
    padding: 28px 18px;
    border: 0;
    box-shadow: none;
  }

  .receipt-row,
  .receipt-item {
    display: grid;
    gap: 4px;
  }

  .receipt-row strong,
  .receipt-item strong {
    text-align: left;
  }

  .receipt-actions {
    justify-content: stretch;
  }

  .receipt-actions .v-btn {
    width: 100%;
  }

  .summary-pane,
  .payment-pane {
    padding: 28px 18px;
  }

  .cart-box {
    padding: 14px;
  }

  .cart-item {
    grid-template-columns: 86px 1fr;
    gap: 14px;
  }

  .item-image {
    width: 86px !important;
    height: 78px !important;
  }

  .item-total {
    min-width: auto;
    font-size: 0.9rem;
  }

  .choice-card,
  .payment-option {
    align-items: flex-start;
    gap: 12px;
    padding: 16px;
  }

  .choice-icon,
  .payment-icon {
    width: 44px;
    height: 44px;
  }
}
</style>
