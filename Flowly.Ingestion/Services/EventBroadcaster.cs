using System.Threading.Channels;
using Flowly.Ingestion.Models;

namespace Flowly.Ingestion.Services;

public sealed class EventBroadcaster
{
    private readonly Lock _lock = new();
    private readonly List<Channel<StoredEvent>> _subscribers = [];

    public ChannelReader<StoredEvent> Subscribe()
    {
        var channel = Channel.CreateBounded<StoredEvent>(new BoundedChannelOptions(100)
        {
            FullMode = BoundedChannelFullMode.DropOldest,
            SingleReader = true
        });

        lock (_lock)
            _subscribers.Add(channel);

        return channel.Reader;
    }

    public void Unsubscribe(ChannelReader<StoredEvent> reader)
    {
        lock (_lock)
            _subscribers.RemoveAll(c => c.Reader == reader);
    }

    public void Publish(StoredEvent evt)
    {
        lock (_lock)
        {
            foreach (var channel in _subscribers)
                channel.Writer.TryWrite(evt);
        }
    }
}
