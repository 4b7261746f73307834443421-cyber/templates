<template>
  <layout :active="1">
    <div class="content-body">
      <div class="container">
        <div class="row">
          <div class="col-xxl-6 col-xl-6 col-lg-12">
            <div class="card">
              <div class="card-body">
                <div class="invite-content">
                  <h4>Invite a friend and get $30</h4>
                  <p>
                    You will receive up to $30 when they： 1.Buy Crypto 2.
                    Deposit 3. Finish Trading Tasks <br /><router-link to="#"
                      >Learn more</router-link
                    >
                  </p>

                  <div class="copy-link">
                    <form action="#">
                      <div class="input-group">
                        <input
                          type="text"
                          class="form-control"
                          v-bind:value="message"
                        />
                        <span class="input-group-text c-pointer" @click="doCopy"
                          >Copy</span
                        >
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-xxl-6 col-xl-6 col-lg-12">
            <div class="card">
              <div class="card-body">
                <div class="invite-content">
                  <h4>Get free BTC every day</h4>
                  <p>
                    Earn free bitcoins in rewards by completing a learning
                    mission daily or inviting friends to Qash.
                    <router-link to="#">Learn more</router-link>
                  </p>

                  <router-link to="#" class="btn btn-primary"
                    >Invite friends to join</router-link
                  >
                </div>
              </div>
            </div>
          </div>
          <div class="col-xxl-4 col-xl-4 col-lg-6">
            <div class="price-widget bg-btc">
              <router-link to="price-details">
                <div class="price-content">
                  <div class="icon-title">
                    <i class="cc BTC-alt"></i>
                    <span>Bitcoin</span>
                  </div>
                  <h5>$ 11,785.10</h5>
                </div>
                <!-- <div id="chart"></div> -->
                <currency-chart />
              </router-link>
            </div>
          </div>
          <div class="col-xxl-4 col-xl-4 col-lg-6">
            <div class="price-widget bg-eth">
              <router-link to="price-details">
                <div class="price-content">
                  <div class="icon-title">
                    <i class="cc ETH-alt"></i>
                    <span>Ethereum</span>
                  </div>
                  <h5>$ 11,785.10</h5>
                </div>
                <currency-chart />
              </router-link>
            </div>
          </div>
          <div class="col-xxl-4 col-xl-4 col-lg-6">
            <div class="price-widget bg-usdt">
              <router-link to="price-details">
                <div class="price-content">
                  <div class="icon-title">
                    <i class="cc USDT-alt"></i>
                    <span>Tether</span>
                  </div>
                  <h5>$ 11,785.10</h5>
                </div>
                <currency-chart />
              </router-link>
            </div>
          </div>
          <div class="col-xxl-3 col-xl-6 col-lg-6">
            <div class="card welcome-profile">
              <div class="card-body">
                <img src="../../assets/images/profile/2.png" alt="" />
                <h4>Welcome, Jannatul Maowa!</h4>
                <p>
                  Looks like you are not verified yet. Verify yourself to use
                  the full potential of Qash.
                </p>

                <ul>
                  <li>
                    <router-link to="#">
                      <span class="verified"
                        ><i class="icofont-check-alt"></i
                      ></span>
                      Verify account
                    </router-link>
                  </li>
                  <li>
                    <router-link to="#">
                      <span class="not-verified"
                        ><i class="icofont-close-line"></i
                      ></span>
                      Two-factor authentication (2FA)
                    </router-link>
                  </li>
                  <li>
                    <router-link to="#">
                      <span class="not-verified"
                        ><i class="icofont-close-line"></i
                      ></span>
                      Deposit money
                    </router-link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div class="col-xxl-3 col-xl-6 col-lg-6">
            <div class="card">
              <div class="card-header">
                <h4 class="card-title">Quick Trade</h4>
              </div>
              <div class="card-body">
                <form
                  method="post"
                  name="myform"
                  class="currency_validate trade-form row g-3"
                  @submit.prevent=""
                >
                  <div class="col-12">
                    <label class="form-label">You Send</label>
                    <div class="input-group">
                      <select class="form-select" name="method">
                        <option value="bank">USD</option>
                        <option value="master">Euro</option>
                      </select>
                      <input
                        type="text"
                        name="currency_amount"
                        class="form-control"
                        placeholder="0.0214 BTC"
                      />
                    </div>
                  </div>

                  <div class="col-12">
                    <label class="form-label">You get</label>
                    <div class="input-group">
                      <select class="form-select" name="method">
                        <option value="bank">BTC</option>
                        <option value="master">ETH</option>
                      </select>
                      <input
                        type="text"
                        name="currency_amount"
                        class="form-control"
                        placeholder="0.0214 BTC"
                      />
                    </div>
                  </div>

                  <p class="mb-0">
                    1 USD ~ 0.000088 BTC
                    <router-link to="#"
                      >Expected rate <br />No extra fees</router-link
                    >
                  </p>

                  <button
                    type="submit"
                    name="submit"
                    class="btn btn-success btn-block"
                  >
                    Exchange Now
                  </button>
                </form>
              </div>
            </div>
          </div>
          <div class="col-xxl-6">
            <div class="card">
              <div class="card-header">
                <h4 class="card-title">Balance</h4>
              </div>
              <div class="card-body">
                <div class="row align-items-center">
                  <div class="col-xxl-6 col-xl-6 col-lg-6">
                    <div class="balance-chart_">
                      <!-- <div id="balance-chart"></div> -->
                      <balance-chart />
                      <h4 class="text-center">Total Balance = $ 5360</h4>
                    </div>
                  </div>
                  <div class="col-xxl-6 col-xl-6 col-lg-6">
                    <perfect-scrollbar class="balance-widget">
                      <li>
                        <div class="icon-title">
                          <i class="cc BTC"></i>
                          <span>Bitcoin</span>
                        </div>
                        <div class="text-end">
                          <h5>0.000242 BTC</h5>
                          <span>0.125 USD</span>
                        </div>
                      </li>
                      <li>
                        <div class="icon-title">
                          <i class="cc USDT"></i>
                          <span>Tether</span>
                        </div>
                        <div class="text-end">
                          <h5>0.000242 USDT</h5>
                          <span>0.125 USD</span>
                        </div>
                      </li>
                      <li>
                        <div class="icon-title">
                          <i class="cc XTZ"></i>
                          <span>Tezos</span>
                        </div>
                        <div class="text-end">
                          <h5>0.000242 XTZ</h5>
                          <span>0.125 USD</span>
                        </div>
                      </li>
                      <li>
                        <div class="icon-title">
                          <i class="cc XMR"></i>
                          <span>Monero</span>
                        </div>
                        <div class="text-end">
                          <h5>0.000242 XMR</h5>
                          <span>0.125 USD</span>
                        </div>
                      </li>
                    </perfect-scrollbar>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-xxl-8 col-xl-8">
            <div class="card home-chart">
              <div class="card-header">
                <h4 class="card-title home-chart">Analytics</h4>
              </div>
              <div class="card-body">
                <div class="home-chart-height">
                  <!-- <div id="chartx"></div> -->
                  <!-- <analytics-chart /> -->
                  <analytics-chart />
                  <div class="row">
                    <div
                      class="col-xxl-3 col-xl-3 col-lg-3 col-md-6 col-6 mb-2"
                    >
                      <div class="chart-price-value">
                        <span>24hr Volume</span>
                        <h5>$236,368.00</h5>
                      </div>
                    </div>
                    <div
                      class="col-xxl-3 col-xl-3 col-lg-3 col-md-6 col-6 mb-2"
                    >
                      <div class="chart-price-value">
                        <span>Marketcap</span>
                        <h5>$236.025B USD</h5>
                      </div>
                    </div>
                    <div
                      class="col-xxl-3 col-xl-3 col-lg-3 col-md-6 col-6 mb-2"
                    >
                      <div class="chart-price-value">
                        <span>24hr Volume</span>
                        <h5>56.3 BTC</h5>
                      </div>
                    </div>
                    <div
                      class="col-xxl-3 col-xl-3 col-lg-3 col-md-6 col-6 mb-2"
                    >
                      <div class="chart-price-value">
                        <span>All Time High</span>
                        <h5>$236,368.00</h5>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-xxl-4 col-xl-4">
            <div class="card">
              <div class="card-header">
                <h4 class="card-title">Trade Balances</h4>
              </div>
              <div class="card-body">
                <perfect-scrollbar
                  tag="ul"
                  class="balance-widget trade-balance"
                >
                  <li>
                    <h5>Trade Balance</h5>
                    <div class="text-end">
                      <h5>$0.0000</h5>
                      <span>Total margin currency balance.</span>
                    </div>
                  </li>
                  <li>
                    <h5>Equity</h5>
                    <div class="text-end">
                      <h5>$0.0000</h5>
                      <span
                        >Trade balance combined with unrealized
                        profit/loss</span
                      >
                    </div>
                  </li>
                  <li>
                    <h5>Used Margin</h5>
                    <div class="text-end">
                      <h5>$0.0000</h5>
                      <span>Total margin amount used in open positions.</span>
                    </div>
                  </li>
                  <li>
                    <h5>Free Margin</h5>
                    <div class="text-end">
                      <h5>$0.0000</h5>
                      <span>Usable margin balance. Equal to equity minus.</span>
                    </div>
                  </li>
                  <li>
                    <h5>Margin Level</h5>
                    <div class="text-end">
                      <h5>$0.0000</h5>
                      <span>Percentage ratio of equity to used margin.</span>
                    </div>
                  </li>
                </perfect-scrollbar>
              </div>
            </div>
          </div>
          <div class="col-xxl-4 col-xl-4">
            <div class="card">
              <div class="card-header">
                <h4 class="card-title">Position Valuation</h4>
              </div>
              <div class="card-body">
                <perfect-scrollbar
                  tag="ul"
                  class="balance-widget position-value"
                >
                  <li>
                    <h5>Opening Cost</h5>
                    <div class="text-end">
                      <h5>$0.0000</h5>
                      <span>Original cost of all open positions.</span>
                    </div>
                  </li>
                  <li>
                    <h5>Current Valuation</h5>
                    <div class="text-end">
                      <h5>$0.0000</h5>
                      <span>Paper valuation of all open positions.</span>
                    </div>
                  </li>
                  <li>
                    <h5>Profit</h5>
                    <div class="text-end">
                      <h5>$0.0000 (0,00%)</h5>
                      <span>Paper profit of all open positions..</span>
                    </div>
                  </li>
                  <li>
                    <h5>Loss</h5>
                    <div class="text-end">
                      <h5>$0.0000 (0,00%)</h5>
                      <span>Paper loss of all open positions.</span>
                    </div>
                  </li>
                  <li>
                    <h5>Fees</h5>
                    <div class="text-end">
                      <h5>$0.0000</h5>
                      <span>Current Fee</span>
                    </div>
                  </li>
                </perfect-scrollbar>
              </div>
            </div>
          </div>
          <div class="col-xxl-8 col-xl-8">
            <div class="card">
              <div class="card-header">
                <h4 class="card-title">Transaction</h4>
              </div>
              <div class="card-body">
                <div class="table-responsive transaction-table">
                  <table class="table table-striped responsive-table">
                    <thead>
                      <tr>
                        <th>Ledger ID</th>
                        <th>Date</th>
                        <th>Type</th>
                        <th>Currency</th>
                        <th>Amount</th>
                        <th>Fee</th>
                        <th>Balance</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>523640</td>
                        <td>January 15</td>
                        <td>
                          <span class="danger-arrow"
                            ><i class="icofont-arrow-down"></i> Sell</span
                          >
                        </td>
                        <td class="coin-name">
                          <i class="cc BTC"></i>
                          Bitcoin
                        </td>
                        <td class="text-danger">-0.000242 BTC</td>
                        <td>0.02%</td>
                        <td>
                          <strong>0.25484 BTC</strong>
                        </td>
                      </tr>
                      <tr>
                        <td>523640</td>
                        <td>January 15</td>
                        <td>
                          <span class="success-arrow"
                            ><i class="icofont-arrow-up"></i>Buy</span
                          >
                        </td>
                        <td class="coin-name">
                          <i class="cc LTC"></i>
                          Litecoin
                        </td>
                        <td class="text-success">-0.000242 BTC</td>
                        <td>0.02%</td>
                        <td>
                          <strong> 0.25484 LTC</strong>
                        </td>
                      </tr>
                      <tr>
                        <td>523640</td>
                        <td>January 15</td>
                        <td>
                          <span class="success-arrow"
                            ><i class="icofont-arrow-up"></i>Buy</span
                          >
                        </td>
                        <td class="coin-name">
                          <i class="cc XRP"></i>
                          Ripple
                        </td>
                        <td class="text-success">-0.000242 BTC</td>
                        <td>0.02%</td>
                        <td>
                          <strong> 0.25484 LTC</strong>
                        </td>
                      </tr>
                      <tr>
                        <td>523640</td>
                        <td>January 15</td>
                        <td>
                          <span class="success-arrow"
                            ><i class="icofont-arrow-up"></i>Buy</span
                          >
                        </td>
                        <td class="coin-name"><i class="cc DASH"></i> Dash</td>
                        <td class="text-success">-0.000242 BTC</td>
                        <td>0.02%</td>
                        <td>
                          <strong> 0.25484 LTC</strong>
                        </td>
                      </tr>
                      <tr>
                        <td>523640</td>
                        <td>January 15</td>
                        <td>
                          <span class="success-arrow"
                            ><i class="icofont-arrow-up"></i>Buy</span
                          >
                        </td>
                        <td class="coin-name">
                          <i class="cc LTC"></i>
                          Litecoin
                        </td>
                        <td class="text-success">-0.000242 BTC</td>
                        <td>0.02%</td>
                        <td>
                          <strong> 0.25484 LTC</strong>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </layout>
</template>
<script>
import BalanceChart from "../../components/qCash/BalanceChart.vue";
import AnalyticsChart from "../../components/qCash/home/AnalyticsChart.vue";
import CurrencyChart from "../../components/qCash/CurrencyChart.vue";
import Layout from "../../components/qCash/Layout";
import { PerfectScrollbar } from "vue2-perfect-scrollbar";

export default {
  components: {
    Layout,
    CurrencyChart,
    BalanceChart,
    AnalyticsChart,
    PerfectScrollbar,
  },
  data() {
    return {
      message: "https://www.Qash.io/join/12345",
    };
  },
  methods: {
    doCopy: function () {
      this.$copyText(this.message).then(
        function () {
          alert("Copied");
        },
        function () {
          alert("Can not copy");
        }
      );
    },
  },
};
</script>
