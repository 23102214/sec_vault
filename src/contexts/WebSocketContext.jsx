import React, { createContext, useContext, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { addNotification } from '../redux/slices/notificationSlice';
import { addAuditLog } from '../redux/slices/auditSlice';
import toast from 'react-hot-toast';

const WebSocketContext = createContext();

export function WebSocketProvider({ children }) {
  const dispatch = useDispatch();
  const [isConnected, setIsConnected] = useState(true);

  useEffect(() => {
    // Simulate periodic enterprise security event heartbeats
    const interval = setInterval(() => {
      // 10% chance of periodic automated HSM check or notification pulse
      const rand = Math.random();
      if (rand < 0.08) {
        const simulatedEvent = {
          title: 'Zero-Trust Audit Pulse',
          message: 'Automated document encryption parity check verified successfully.',
          type: 'INFO',
        };
        dispatch(addNotification(simulatedEvent));
      }
    }, 45000);

    return () => clearInterval(interval);
  }, [dispatch]);

  const emitEvent = (eventType, payload) => {
    // Allows any component to dispatch real-time events to the bus
    if (eventType === 'DOCUMENT_UPLOADED') {
      dispatch(
        addAuditLog({
          action: 'DOCUMENT_UPLOAD',
          user: payload.uploadedBy || 'Current User',
          details: `Uploaded encrypted document: ${payload.title} (${payload.classification})`,
          status: 'SUCCESS',
        })
      );
      dispatch(
        addNotification({
          title: 'Document Encrypted & Uploaded',
          message: `${payload.title} was encrypted with AES-256-GCM and stored in Vault.`,
          type: 'SUCCESS',
        })
      );
      toast.success(`Encrypted: ${payload.title}`);
    } else if (eventType === 'ACCESS_REQUESTED') {
      dispatch(
        addAuditLog({
          action: 'ACCESS_REQUEST',
          user: payload.requestedBy,
          details: `Requested access to document ID: ${payload.documentTitle}`,
          status: 'PENDING',
        })
      );
      dispatch(
        addNotification({
          title: 'New Access Request',
          message: `${payload.requestedBy} requested access to ${payload.documentTitle}.`,
          type: 'APPROVAL_REQUEST',
        })
      );
    }
  };

  return (
    <WebSocketContext.Provider value={{ isConnected, emitEvent }}>
      {children}
    </WebSocketContext.Provider>
  );
}

export const useWebSocket = () => useContext(WebSocketContext);
