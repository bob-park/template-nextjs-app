'use client';

import { useEffect } from 'react';

import { Client, StompSubscription } from '@stomp/stompjs';

interface WebSocketProps {
  host: string;
  auth: {
    accessToken: string;
  };
  destination: {
    pub: string;
    sub: string;
  };
  onConnect?: () => void;
  onSubscribe?: (data: string) => void;
  onClose?: () => void;
}

export default function useWebSocket({
  host,
  auth,
  destination,
  onConnect,
  onSubscribe,
  onClose,
}: Readonly<WebSocketProps>) {
  // useEffect
  useEffect(() => {
    let subscription: StompSubscription | null = null;

    const wsClient = new Client({
      webSocketFactory: () => new WebSocket(host),
      reconnectDelay: 5000,
      heartbeatIncoming: 4000,
      heartbeatOutgoing: 4000,
      onConnect: () => {
        if (destination.sub) {
          subscription = wsClient.subscribe(
            destination.sub,
            (message) => {
              onSubscribe && onSubscribe(message.body);
            },
            {
              Authorization: `Bearer ${auth.accessToken}`,
            },
          );
        }
      },
      onDisconnect: () => {},
    });

    wsClient.activate();

    onConnect?.();

    return () => {
      subscription && subscription.unsubscribe({ destination: destination.sub });

      onClose?.();

      wsClient.deactivate();
    };
  }, []);
}
