import * as signalR from "@microsoft/signalr";
import { emitter } from "@/utils/mitt";
import { getToken } from "@/utils/auth";
import { useServerStoreHook } from "@/store/modules/server";

export let connection: any;
export function useSignalR() {
  /**
   * 开始连接SignalR
   */
  function startConnect(): void {
    connection = connectionsignalR();

    // connection.on("onlineMessage", (msg: any) => {
    //   const message = JSON.parse(msg);
    //   emitter.emit("imageInfo", message);
    // });

    // 开始连接
    connection.start();
  }
  /**
   * 关闭SignalR连接
   */
  function closeConnect(): void {
    if (connection) {
      connection.stop();
    }
  }

  /**
   * 连接signalr
   */
  function connectionsignalR() {
    const { accessToken } = getToken();
    console.log(accessToken);
    let baseUrl = useServerStoreHook().getSocketUrl;
    if (baseUrl.charAt(baseUrl.length - 1) === "/") {
      baseUrl = baseUrl.slice(0, -1); // 使用 slice 方法截取除了最后一个字符以外的部分
    }
    const url = `${baseUrl}/signalr-eventbushub`;
    connection = new signalR.HubConnectionBuilder()
      .withUrl(url, {
        accessTokenFactory: () => accessToken,
        skipNegotiation: true,
        transport: signalR.HttpTransportType.WebSockets
      } as any)
      .withAutomaticReconnect({
        nextRetryDelayInMilliseconds: retryContext => {
          // 重连规则：重连次数<300：间隔1s;重试次数<3000:间隔3s;重试次数>3000:间隔30s
          const count = retryContext.previousRetryCount / 300;
          if (count < 1) {
            // 重试次数<300,间隔1s
            return 1000;
          } else if (count < 10) {
            // 重试次数>300:间隔5s
            return 1000 * 5;
          } // 重试次数>3000:间隔30s
          else {
            return 1000 * 30;
          }
        }
      })
      .configureLogging(signalR.LogLevel.Debug)
      .build();
    return connection;
  }
  return { startConnect, closeConnect };
}
