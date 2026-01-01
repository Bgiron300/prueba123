import { router, useLocalSearchParams } from 'expo-router';
import { 
  MapPin, 
  Calendar, 
  Clock, 
  Users, 
  Send, 
  Pin, 
  Trash2, 
  CheckCircle,
} from 'lucide-react-native';
import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Alert,
  Linking,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { 
  MOCK_PLAN_GROUPS, 
  MOCK_MESSAGES, 
  CURRENT_USER_ID,
  ChatMessage,
  PlanGroup,
} from '@/mocks/chats';

export default function GroupChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [group, setGroup] = useState<PlanGroup | null>(null);
  const [selectedMessage, setSelectedMessage] = useState<string | null>(null);
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    const foundGroup = MOCK_PLAN_GROUPS.find((g) => g.id === id);
    if (foundGroup) {
      setGroup(foundGroup);
      const groupMessages = MOCK_MESSAGES.filter((m) => m.groupId === id);
      setMessages(groupMessages);
    }
  }, [id]);

  const isAdmin = group?.adminId === CURRENT_USER_ID;

  const handleSend = () => {
    if (!inputText.trim() || !group) return;

    const newMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      groupId: group.id,
      type: 'user',
      content: inputText.trim(),
      senderId: CURRENT_USER_ID,
      senderName: 'Tú',
      senderAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80',
      timestamp: new Date().toISOString(),
    };

    setMessages([...messages, newMessage]);
    setInputText('');

    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const handlePinMessage = (messageId: string) => {
    setMessages(
      messages.map((msg) =>
        msg.id === messageId ? { ...msg, isPinned: !msg.isPinned } : msg
      )
    );
    setSelectedMessage(null);
  };

  const handleDeleteMessage = (messageId: string) => {
    Alert.alert(
      'Eliminar mensaje',
      '¿Estás seguro de eliminar este mensaje?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => {
            setMessages(messages.filter((msg) => msg.id !== messageId));
            setSelectedMessage(null);
          },
        },
      ]
    );
  };

  const handleFinalizePlan = () => {
    Alert.alert(
      'Finalizar plan',
      'Al finalizar el plan, el grupo se cerrará y el chat se eliminará después de 24 horas. ¿Continuar?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Finalizar',
          style: 'destructive',
          onPress: () => {
            if (group) {
              setGroup({ ...group, status: 'closed', closedAt: new Date().toISOString() });
              const systemMessage: ChatMessage = {
                id: `msg-${Date.now()}`,
                groupId: group.id,
                type: 'system',
                content: 'El plan ha sido finalizado. Este chat se eliminará en 24 horas.',
                timestamp: new Date().toISOString(),
              };
              setMessages([...messages, systemMessage]);
            }
          },
        },
      ]
    );
  };

  const openLink = (url: string) => {
    Linking.openURL(url);
  };

  const pinnedMessages = messages.filter((msg) => msg.isPinned);

  if (!group) {
    return (
      <View style={styles.container}>
        <SafeAreaView edges={['top']} style={styles.safeArea}>
          <Text style={styles.errorText}>Grupo no encontrado</Text>
        </SafeAreaView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <SafeAreaView edges={['top']} style={styles.headerSafeArea}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>

          <View style={styles.headerContent}>
            <Text style={styles.headerTitle} numberOfLines={1}>
              {group.planTitle}
            </Text>
            <View style={styles.headerMeta}>
              <Users size={12} color={Colors.textSecondary} />
              <Text style={styles.headerMetaText}>{group.participants.length}</Text>
              {group.status === 'closed' && (
                <>
                  <View style={styles.dot} />
                  <Text style={styles.closedText}>Cerrado</Text>
                </>
              )}
            </View>
          </View>

          {isAdmin && group.status === 'active' && (
            <TouchableOpacity onPress={handleFinalizePlan} style={styles.finalizeButton}>
              <CheckCircle size={20} color={Colors.accent} />
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.planInfoCard}>
          <View style={styles.planInfoRow}>
            <MapPin size={14} color={Colors.primary} />
            <Text style={styles.planInfoText} numberOfLines={1}>
              {group.planLocation}
            </Text>
          </View>
          <View style={styles.planInfoRow}>
            <Calendar size={14} color={Colors.secondary} />
            <Text style={styles.planInfoText}>
              {new Date(group.planDate).toLocaleDateString('es-ES', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              })}
            </Text>
            <Clock size={14} color={Colors.secondary} style={styles.clockIcon} />
            <Text style={styles.planInfoText}>{group.planTime}</Text>
          </View>
        </View>

        {pinnedMessages.length > 0 && (
          <View style={styles.pinnedMessagesContainer}>
            {pinnedMessages.map((msg) => (
              <View key={msg.id} style={styles.pinnedMessage}>
                <Pin size={12} color={Colors.accent} />
                <Text style={styles.pinnedMessageText} numberOfLines={1}>
                  {msg.content}
                </Text>
              </View>
            ))}
          </View>
        )}
      </SafeAreaView>

      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MessageItem
            message={item}
            isAdmin={isAdmin}
            isSelected={selectedMessage === item.id}
            onSelect={setSelectedMessage}
            onPin={handlePinMessage}
            onDelete={handleDeleteMessage}
            onOpenLink={openLink}
          />
        )}
        contentContainerStyle={styles.messagesList}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
      />

      {group.status === 'active' && (
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
        >
          <SafeAreaView edges={['bottom']} style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Escribe un mensaje..."
              placeholderTextColor={Colors.textTertiary}
              value={inputText}
              onChangeText={setInputText}
              multiline
              maxLength={500}
            />
            <TouchableOpacity
              style={[styles.sendButton, !inputText.trim() && styles.sendButtonDisabled]}
              onPress={handleSend}
              disabled={!inputText.trim()}
            >
              <Send
                size={20}
                color={inputText.trim() ? Colors.surface : Colors.textTertiary}
              />
            </TouchableOpacity>
          </SafeAreaView>
        </KeyboardAvoidingView>
      )}

      {group.status === 'closed' && (
        <SafeAreaView edges={['bottom']} style={styles.closedBanner}>
          <Text style={styles.closedBannerText}>
            Este plan ha finalizado. El chat se eliminará en 24 horas.
          </Text>
        </SafeAreaView>
      )}
    </View>
  );
}

interface MessageItemProps {
  message: ChatMessage;
  isAdmin: boolean;
  isSelected: boolean;
  onSelect: (id: string | null) => void;
  onPin: (id: string) => void;
  onDelete: (id: string) => void;
  onOpenLink: (url: string) => void;
}

function MessageItem({
  message,
  isAdmin,
  isSelected,
  onSelect,
  onPin,
  onDelete,
  onOpenLink,
}: MessageItemProps) {
  const isOwnMessage = message.senderId === CURRENT_USER_ID;
  const isSystemMessage = message.type === 'system';

  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const hasLink = urlRegex.test(message.content);

  if (isSystemMessage) {
    return (
      <View style={styles.systemMessageContainer}>
        <View style={styles.systemMessage}>
          <Text style={styles.systemMessageText}>{message.content}</Text>
        </View>
      </View>
    );
  }

  const renderMessageContent = () => {
    if (!hasLink) {
      return <Text style={styles.messageText}>{message.content}</Text>;
    }

    const parts = message.content.split(urlRegex);
    const matches = message.content.match(urlRegex);

    return (
      <Text style={styles.messageText}>
        {parts.map((part, index) => {
          if (matches && matches.includes(part)) {
            return (
              <Text
                key={index}
                style={styles.linkText}
                onPress={() => onOpenLink(part)}
              >
                {part}
              </Text>
            );
          }
          return part;
        })}
      </Text>
    );
  };

  return (
    <Pressable
      style={[styles.messageContainer, isOwnMessage && styles.ownMessageContainer]}
      onLongPress={() => onSelect(isSelected ? null : message.id)}
    >
      {!isOwnMessage && (
        <Image source={{ uri: message.senderAvatar }} style={styles.avatar} />
      )}

      <View style={[styles.messageBubble, isOwnMessage && styles.ownMessageBubble]}>
        {!isOwnMessage && (
          <Text style={styles.senderName}>{message.senderName}</Text>
        )}
        {renderMessageContent()}
        <Text style={[styles.timestamp, isOwnMessage && styles.ownTimestamp]}>
          {new Date(message.timestamp).toLocaleTimeString('es-ES', {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </Text>
      </View>

      {isSelected && (isAdmin || isOwnMessage) && (
        <View style={styles.messageActions}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => onPin(message.id)}
          >
            <Pin size={16} color={message.isPinned ? Colors.accent : Colors.text} />
          </TouchableOpacity>
          {isAdmin && (
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => onDelete(message.id)}
            >
              <Trash2 size={16} color={Colors.error} />
            </TouchableOpacity>
          )}
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  safeArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
  headerSafeArea: {
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.borderLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: 20,
    color: Colors.text,
    fontWeight: '600' as const,
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: Colors.text,
    marginBottom: 2,
  },
  headerMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  headerMetaText: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: Colors.textSecondary,
    marginHorizontal: 4,
  },
  closedText: {
    fontSize: 12,
    color: Colors.error,
    fontWeight: '600' as const,
  },
  finalizeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.accentLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  planInfoCard: {
    backgroundColor: Colors.primaryLight,
    marginHorizontal: 16,
    marginBottom: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
    gap: 6,
  },
  planInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  planInfoText: {
    fontSize: 13,
    color: Colors.primaryDark,
    flex: 1,
  },
  clockIcon: {
    marginLeft: 8,
  },
  pinnedMessagesContainer: {
    backgroundColor: Colors.accentLight,
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 6,
  },
  pinnedMessage: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  pinnedMessageText: {
    flex: 1,
    fontSize: 13,
    color: Colors.accent,
    fontWeight: '600' as const,
  },
  messagesList: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  systemMessageContainer: {
    alignItems: 'center',
    marginVertical: 8,
  },
  systemMessage: {
    backgroundColor: Colors.borderLight,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
  },
  systemMessageText: {
    fontSize: 13,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  messageContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
    marginBottom: 8,
  },
  ownMessageContainer: {
    flexDirection: 'row-reverse',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.borderLight,
  },
  messageBubble: {
    maxWidth: '70%',
    backgroundColor: Colors.surface,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
    borderBottomLeftRadius: 4,
  },
  ownMessageBubble: {
    backgroundColor: Colors.primary,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 4,
  },
  senderName: {
    fontSize: 12,
    fontWeight: '600' as const,
    color: Colors.textSecondary,
    marginBottom: 2,
  },
  messageText: {
    fontSize: 15,
    color: Colors.text,
    lineHeight: 20,
  },
  linkText: {
    color: Colors.secondary,
    textDecorationLine: 'underline',
  },
  timestamp: {
    fontSize: 11,
    color: Colors.textTertiary,
    marginTop: 4,
  },
  ownTimestamp: {
    color: 'rgba(255, 255, 255, 0.7)',
  },
  messageActions: {
    flexDirection: 'row',
    gap: 8,
    marginLeft: 8,
  },
  actionButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.shadowLight,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 2,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 12,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    gap: 12,
  },
  input: {
    flex: 1,
    minHeight: 40,
    maxHeight: 100,
    backgroundColor: Colors.background,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 15,
    color: Colors.text,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: Colors.borderLight,
  },
  closedBanner: {
    backgroundColor: Colors.errorLight,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  closedBannerText: {
    fontSize: 13,
    color: Colors.error,
    textAlign: 'center',
    fontWeight: '600' as const,
  },
});
